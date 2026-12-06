import { Router } from "express";
import { safeConfigSummary } from "../config.js";
import {
  computeDashboardAnalytics,
  getAiSettings,
  getEventSchedules,
  getVenueConfig,
  listAllGuests,
  listAuditLogs,
  listCheckins,
  listWhatsAppCampaigns,
  listWhatsAppMessages,
  listWhatsAppTemplates,
  recordAudit,
  updateAiSettings,
  updateEventSchedules,
  updateVenueConfig
} from "../lib/store.js";
import { sendWeddingEmail } from "../services/emailService.js";

export const adminRouter = Router();

/** GET /api/admin/dashboard — Complete overview for the 15-module Admin Control Panel. */
adminRouter.get("/admin/dashboard", (_req, res) => {
  const analytics = computeDashboardAnalytics();
  res.json({
    ok: true,
    config: safeConfigSummary(),
    ...analytics,
    events: getEventSchedules(),
    venue: getVenueConfig(),
    aiSettings: getAiSettings(),
    templates: listWhatsAppTemplates(),
    campaigns: listWhatsAppCampaigns().slice(0, 20),
    messages: listWhatsAppMessages().slice(0, 50),
    checkins: listCheckins().slice(0, 30),
    auditLogs: listAuditLogs().slice(0, 30)
  });
});

/** GET /api/analytics — Dedicated analytics endpoint for charts and breakdowns. */
adminRouter.get("/analytics", (_req, res) => {
  res.json({
    ok: true,
    ...computeDashboardAnalytics()
  });
});

/** PUT /api/admin/events — Update ceremony dates, times, venues, and dress codes. */
adminRouter.put("/admin/events", (req, res) => {
  const { events } = req.body as { events?: ReturnType<typeof getEventSchedules> };
  if (!Array.isArray(events)) {
    return res.status(400).json({ ok: false, message: "events array is required." });
  }
  const updated = updateEventSchedules(events);
  recordAudit("admin", "super_admin", "EVENTS_UPDATED", "events");
  return res.json({ ok: true, events: updated });
});

/** PUT /api/admin/venue — Update main wedding venue and RSVP deadline. */
adminRouter.put("/admin/venue", (req, res) => {
  const updated = updateVenueConfig(req.body ?? {});
  recordAudit("admin", "super_admin", "VENUE_UPDATED", "venue");
  return res.json({ ok: true, venue: updated });
});

/** PUT /api/admin/ai-settings — Configure the Pallavi & Vijay Wedding Assistant. */
adminRouter.put("/admin/ai-settings", (req, res) => {
  const updated = updateAiSettings(req.body ?? {});
  recordAudit("admin", "super_admin", "AI_SETTINGS_UPDATED", "ai_settings");
  return res.json({ ok: true, aiSettings: updated });
});

/** POST /api/admin/send-email — Send digital invitation email via Resend API. */
adminRouter.post("/admin/send-email", async (req, res) => {
  const { guestId } = req.body as { guestId?: string };
  const guests = listAllGuests();
  const guest = guests.find((g) => g.id === guestId || g.guestCode === guestId);
  if (!guest || !guest.email) {
    return res.status(400).json({
      ok: false,
      message: "Guest not found or does not have an email address."
    });
  }

  const result = await sendWeddingEmail({
    to: guest.email,
    subject: "Royal Wedding Invitation — Pallavi & Vijay (10 February 2027)",
    guestName: `${guest.fullName} ${guest.familyName}`.trim(),
    invitationUrl: guest.invitationUrl,
    guestCode: guest.guestCode,
    kind: "invitation"
  });

  recordAudit("admin", "super_admin", "EMAIL_INVITATION_SENT", "guest", guest.guestCode, {
    status: result.status
  });

  return res.json({ ok: result.status !== "failed", ...result });
});
