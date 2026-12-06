import { Router } from "express";
import { invitationGenerateSchema } from "../lib/schemas.js";
import {
  createGuestRecord,
  findGuestByIdOrCodeOrToken,
  getEventSchedules,
  getVenueConfig,
  updateGuestRecord
} from "../lib/store.js";

export const invitationRouter = Router();

/**
 * GET /api/invitation/:id and GET /api/invitations/:id
 * Public lookup for personalized digital invitations (/invite/GUEST-1024 or token).
 * Strictly strips mobileNumber, email, address, and internal UUIDs before responding.
 */
function handlePublicInvitationLookup(idParam: string, res: import("express").Response) {
  const guest = findGuestByIdOrCodeOrToken(idParam);
  if (!guest) {
    return res.status(404).json({ ok: false, message: "Invitation not found." });
  }

  if (guest.invitationStatus === "created" || guest.invitationStatus === "sent") {
    updateGuestRecord(guest.id, { invitationStatus: "opened" });
  }

  return res.json({
    ok: true,
    guest: {
      guestCode: guest.guestCode,
      invitationId: guest.guestCode,
      invitationToken: guest.invitationToken,
      guestName: guest.fullName,
      fullName: guest.fullName,
      fullNameMr: guest.fullNameMr,
      familyName: guest.familyName,
      category: guest.category,
      rsvpStatus: guest.rsvpStatus,
      accompanyingGuests: guest.accompanyingGuests,
      attendingEvents: guest.attendingEvents,
      qrCodePayload: guest.qrCodePayload,
      url: guest.invitationUrl
    },
    events: getEventSchedules(),
    venue: getVenueConfig()
  });
}

invitationRouter.get("/invitation/:id", (req, res) => {
  handlePublicInvitationLookup(String(req.params.id), res);
});

invitationRouter.get("/invitations/:id", (req, res) => {
  handlePublicInvitationLookup(String(req.params.id), res);
});

/** POST /api/invitations/generate — Generate or retrieve a personalized digital invitation. */
invitationRouter.post("/invitations/generate", (req, res) => {
  const parsed = invitationGenerateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ ok: false, message: "Invalid invitation generation request." });
  }

  const data = parsed.data;
  if (data.guestId) {
    const existing = findGuestByIdOrCodeOrToken(data.guestId);
    if (!existing) {
      return res.status(404).json({ ok: false, message: "Guest not found." });
    }
    return res.json({
      ok: true,
      invitation: {
        guestCode: existing.guestCode,
        invitationToken: existing.invitationToken,
        fullName: existing.fullName,
        familyName: existing.familyName,
        invitationUrl: existing.invitationUrl,
        qrCodePayload: existing.qrCodePayload
      }
    });
  }

  if (!data.fullName || !data.familyName || !data.mobileNumber) {
    return res.status(400).json({
      ok: false,
      message: "fullName, familyName, and mobileNumber are required to generate a new guest invitation."
    });
  }

  const created = createGuestRecord({
    fullName: data.fullName,
    familyName: data.familyName,
    mobileNumber: data.mobileNumber,
    category: data.category ?? "Relatives",
    accompanyingGuests: 1,
    whatsappConsent: true
  });

  const guest = created.guest ?? created.existing!;
  return res.status(created.duplicate ? 200 : 201).json({
    ok: true,
    duplicate: Boolean(created.duplicate),
    invitation: {
      guestCode: guest.guestCode,
      invitationToken: guest.invitationToken,
      fullName: guest.fullName,
      familyName: guest.familyName,
      invitationUrl: guest.invitationUrl,
      qrCodePayload: guest.qrCodePayload
    }
  });
});
