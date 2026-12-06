import { Router } from "express";
import { rsvpSchema } from "../lib/schemas.js";
import {
  computeDashboardAnalytics,
  listAllGuests,
  recordRsvpSubmission
} from "../lib/store.js";
import { sendWeddingEmail } from "../services/emailService.js";
import { sendInvitationMessage } from "../services/whatsappService.js";

export const rsvpRouter = Router();

/** POST /api/rsvp — Record or update a guest's RSVP before the deadline. */
rsvpRouter.post("/rsvp", async (req, res) => {
  const parsed = rsvpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      status: "invalid",
      issues: parsed.error.issues.map((i) => i.path.join("."))
    });
  }

  const input = parsed.data;
  const { guest, isUpdate } = recordRsvpSubmission(input);

  // Trigger optional confirmation email if email & Resend API are configured
  let emailStatus: string = "not_requested";
  if (guest.email) {
    const emailRes = await sendWeddingEmail({
      to: guest.email,
      subject: "RSVP Confirmation — Pallavi & Vijay Wedding (10 February 2027)",
      guestName: `${guest.fullName} ${guest.familyName}`.trim(),
      invitationUrl: guest.invitationUrl,
      guestCode: guest.guestCode,
      kind: "rsvp_confirmation"
    });
    emailStatus = emailRes.status;
  }

  // Trigger optional WhatsApp RSVP confirmation if Meta Cloud API is configured
  const waRes = await sendInvitationMessage({
    guestId: guest.id,
    guestCode: guest.guestCode,
    to: guest.mobileNumber,
    guestFullName: `${guest.fullName} ${guest.familyName}`.trim(),
    invitationUrl: guest.invitationUrl,
    templateType: "rsvp_confirmation"
  });

  return res.status(isUpdate ? 200 : 201).json({
    ok: true,
    status: isUpdate ? "updated" : "stored",
    guestCode: guest.guestCode,
    rsvpStatus: guest.rsvpStatus,
    accompanyingGuests: guest.accompanyingGuests,
    attendingEvents: guest.attendingEvents,
    qrCodePayload: guest.qrCodePayload,
    invitationUrl: guest.invitationUrl,
    notifications: {
      whatsapp: waRes.status,
      email: emailStatus
    }
  });
});

/** GET /api/rsvp — Retrieve RSVP records and attendance summary. */
rsvpRouter.get("/rsvp", (_req, res) => {
  const guests = listAllGuests();
  const analytics = computeDashboardAnalytics();
  res.json({
    ok: true,
    count: guests.filter((g) => g.rsvpStatus !== "pending").length,
    summary: {
      totalInvited: analytics.kpis.totalGuests,
      confirmed: analytics.kpis.rsvpConfirmed,
      declined: analytics.kpis.rsvpDeclined,
      maybe: analytics.kpis.rsvpMaybe,
      pending: analytics.kpis.rsvpPending,
      totalExpectedAttendees: analytics.kpis.totalExpectedAttendees,
      eventAttendance: analytics.eventAttendance,
      familyStatistics: analytics.familyStatistics
    },
    replies: guests.filter((g) => g.rsvpStatus !== "pending")
  });
});
