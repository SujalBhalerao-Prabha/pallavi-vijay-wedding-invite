import { Router } from "express";
import { checkinSchema } from "../lib/schemas.js";
import { generateQrPayload, verifyQrPayload } from "../lib/security.js";
import {
  computeDashboardAnalytics,
  findGuestByIdOrCodeOrToken,
  listCheckins,
  recordAudit,
  recordCheckin
} from "../lib/store.js";

export const checkinRouter = Router();

/** POST /api/qr/generate — Generate or verify a signed QR code payload for a guest. */
checkinRouter.post("/qr/generate", (req, res) => {
  const { guestId, guestCode } = req.body as { guestId?: string; guestCode?: string };
  const lookup = guestId || guestCode || "";
  const guest = findGuestByIdOrCodeOrToken(lookup);
  if (!guest) {
    return res.status(404).json({ ok: false, message: "Guest not found." });
  }

  const qrPayload = guest.qrCodePayload || generateQrPayload(guest.guestCode, guest.invitationToken);
  return res.json({
    ok: true,
    guestCode: guest.guestCode,
    fullName: guest.fullName,
    familyName: guest.familyName,
    category: guest.category,
    qrCodePayload: qrPayload
  });
});

/** POST /api/checkin — Scan QR code or manually verify guest and record attendance (prevents duplicate check-in). */
checkinRouter.post("/checkin", (req, res) => {
  const parsed = checkinSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: "Invalid check-in request." });
  }

  const { qrPayload, guestCode, guestId, eventKey, attendeesCount, verifiedBy } = parsed.data;
  let identifier = guestId || guestCode || "";
  let method: "qr_scan" | "manual_lookup" = "manual_lookup";

  if (qrPayload) {
    method = "qr_scan";
    const verified = verifyQrPayload(qrPayload);
    if (!verified.valid && !findGuestByIdOrCodeOrToken(qrPayload)) {
      return res.status(400).json({
        ok: false,
        status: "invalid_qr",
        message: "Unrecognized or invalid QR code."
      });
    }
    identifier = verified.guestCode ?? qrPayload;
  }

  const guest = findGuestByIdOrCodeOrToken(identifier);
  if (!guest) {
    return res.status(404).json({
      ok: false,
      status: "not_found",
      message: "No guest matched this QR code or Guest ID."
    });
  }

  const result = recordCheckin({
    guest,
    eventKey,
    attendeesCount,
    verifiedBy,
    method
  });

  if (result.alreadyCheckedIn) {
    return res.status(409).json({
      ok: false,
      status: "duplicate_checkin",
      message: `${guest.fullName} (${guest.guestCode}) is already checked in for ${eventKey}.`,
      checkin: result.record,
      guest
    });
  }

  recordAudit(verifiedBy, "checkin_staff", "GUEST_CHECKIN", "guest", guest.guestCode, {
    eventKey,
    method
  });

  return res.status(201).json({
    ok: true,
    status: "checked_in",
    message: `Welcome ${guest.fullName} (${guest.familyName})! Check-in confirmed.`,
    checkin: result.record,
    guest
  });
});

/** GET /api/checkin — Real-time check-in statistics and recent check-in feed. */
checkinRouter.get("/checkin", (_req, res) => {
  const analytics = computeDashboardAnalytics();
  res.json({
    ok: true,
    stats: {
      totalExpectedAttendees: analytics.kpis.totalExpectedAttendees,
      guestsCheckedIn: analytics.kpis.qrCheckins,
      guestsNotCheckedIn: analytics.kpis.notCheckedIn,
      eventAttendance: analytics.eventAttendance
    },
    recentCheckins: listCheckins()
  });
});
