import { Router } from "express";
import {
  invitationSchema,
  whatsappBulkSendSchema,
  whatsappSendSchema
} from "../lib/schemas.js";
import {
  executeBulkWhatsAppCampaign,
  sendInvitationMessage
} from "../services/whatsappService.js";
import { alreadyInvited, recordGuest } from "../services/invitationService.js";
import { CONFIG, whatsappConfigured } from "../config.js";
import {
  handleGuestOptOut,
  listWhatsAppCampaigns,
  listWhatsAppMessages,
  listWhatsAppTemplates,
  recordAudit,
  updateWhatsAppMessageStatusByMetaId
} from "../lib/store.js";
import { verifyMetaWebhookSignature } from "../lib/security.js";

export const whatsappRouter = Router();

/**
 * POST /api/send-whatsapp-invitation (Backwards-compatible route used by Invitation.tsx)
 * FORM → VALIDATE → CREATE GUEST → SEND → REPORT REAL STATUS
 */
whatsappRouter.post("/send-whatsapp-invitation", async (req, res) => {
  const parsed = invitationSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      status: "failed",
      message: "Invalid guest details.",
      issues: parsed.data ? undefined : parsed.error.issues.map((i) => i.path.join("."))
    });
  }

  const input = parsed.data;

  if (alreadyInvited(input.whatsapp)) {
    return res.status(409).json({
      ok: false,
      status: "failed",
      message: "An invitation has already been sent to this number."
    });
  }

  const guestRec = recordGuest(input, "not_configured");

  if (!whatsappConfigured()) {
    return res.status(200).json({
      ok: true,
      status: "not_configured",
      invitationId: guestRec.invitationId,
      url: guestRec.url,
      qrCodePayload: guestRec.qrCodePayload,
      message: "WhatsApp API credentials are not set, so nothing was sent."
    });
  }

  const result = await sendInvitationMessage({
    guestId: guestRec.invitationId,
    guestCode: guestRec.invitationId,
    to: input.whatsapp,
    guestFullName: `${input.guestName} ${input.familyName}`,
    invitationUrl: input.url
  });

  recordGuest(input, result.status);

  return res.status(result.status === "failed" ? 502 : 200).json({
    ok: result.status === "sent",
    status: result.status,
    invitationId: guestRec.invitationId,
    url: guestRec.url,
    qrCodePayload: guestRec.qrCodePayload,
    message:
      result.status === "sent"
        ? "Invitation delivered."
        : `Delivery failed (${result.reason ?? "unknown"}).`
  });
});

/** POST /api/whatsapp/send — Send an individual template message (invitation, PDF, RSVP confirmation, reminder, thank-you, location). */
whatsappRouter.post("/whatsapp/send", async (req, res) => {
  const parsed = whatsappSendSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      status: "failed",
      message: "Invalid WhatsApp send request."
    });
  }

  const data = parsed.data;
  const result = await sendInvitationMessage({
    guestId: data.guestId,
    to: data.to,
    guestFullName: data.guestFullName,
    invitationUrl: data.invitationUrl,
    pdfUrl: data.pdfUrl,
    templateType: data.templateType,
    language: data.language
  });

  return res.status(result.status === "failed" ? 502 : 200).json({
    ok: result.status === "sent" || result.status === "not_configured",
    status: result.status,
    messageId: result.messageId,
    templateUsed: result.templateUsed,
    reason: result.reason
  });
});

/** POST /api/whatsapp/bulk-send — Execute a controlled batch WhatsApp campaign. */
whatsappRouter.post("/whatsapp/bulk-send", async (req, res) => {
  const parsed = whatsappBulkSendSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      message: "Invalid bulk campaign parameters."
    });
  }

  const summary = await executeBulkWhatsAppCampaign(parsed.data);
  recordAudit("admin", "super_admin", "WHATSAPP_BULK_CAMPAIGN", "campaign", summary.campaignId, summary);

  return res.json({
    ok: true,
    ...summary
  });
});

/** GET /api/whatsapp/messages — Retrieve message delivery logs and campaigns. */
whatsappRouter.get("/whatsapp/messages", (_req, res) => {
  res.json({
    ok: true,
    whatsappConfigured: whatsappConfigured(),
    messages: listWhatsAppMessages(),
    campaigns: listWhatsAppCampaigns(),
    templates: listWhatsAppTemplates()
  });
});

/** GET /api/whatsapp/webhook — Meta Cloud API Webhook Verification Challenge. */
whatsappRouter.get("/whatsapp/webhook", (req, res) => {
  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === CONFIG.whatsapp.verifyToken) {
    return res.status(200).send(String(challenge ?? ""));
  }
  return res.status(403).json({ ok: false, message: "Webhook verification failed." });
});

/** POST /api/whatsapp/webhook — Handle Meta delivery status callbacks (sent/delivered/read/failed) & STOP opt-outs. */
whatsappRouter.post("/whatsapp/webhook", (req, res) => {
  const rawBody = JSON.stringify(req.body ?? {});
  const sig = req.headers["x-hub-signature-256"] as string | undefined;

  if (!verifyMetaWebhookSignature(rawBody, sig)) {
    return res.status(401).json({ ok: false, message: "Invalid webhook signature." });
  }

  const body = req.body as {
    entry?: {
      changes?: {
        value?: {
          statuses?: {
            id: string;
            status: "sent" | "delivered" | "read" | "failed";
            errors?: { title?: string }[];
          }[];
          messages?: {
            from: string;
            text?: { body?: string };
          }[];
        };
      }[];
    }[];
  };

  let updatedStatuses = 0;
  let optOutsProcessed = 0;

  for (const entry of body.entry ?? []) {
    for (const change of entry.changes ?? []) {
      const val = change.value;
      if (!val) continue;

      for (const st of val.statuses ?? []) {
        if (st.id && ["sent", "delivered", "read", "failed"].includes(st.status)) {
          const ok = updateWhatsAppMessageStatusByMetaId(
            st.id,
            st.status,
            st.errors?.[0]?.title
          );
          if (ok) updatedStatuses += 1;
        }
      }

      for (const incoming of val.messages ?? []) {
        const text = (incoming.text?.body ?? "").trim().toUpperCase();
        if (text === "STOP" || text === "UNSUBSCRIBE") {
          if (handleGuestOptOut(incoming.from)) optOutsProcessed += 1;
        }
      }
    }
  }

  return res.status(200).json({ ok: true, updatedStatuses, optOutsProcessed });
});
