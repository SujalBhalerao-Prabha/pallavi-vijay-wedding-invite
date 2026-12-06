import { CONFIG, whatsappConfigured } from "../config.js";
import {
  createCampaignRecord,
  findGuestByIdOrCodeOrToken,
  listAllGuests,
  logWhatsAppMessage
} from "../lib/store.js";
import type { GuestEntity } from "../lib/store.js";

export type DeliveryStatus = "sent" | "not_configured" | "failed" | "opted_out";

export interface DeliveryResult {
  status: DeliveryStatus;
  /** Meta's message id when the send succeeded. */
  messageId?: string;
  /** Safe, non-sensitive reason for a failure. */
  reason?: string;
  templateUsed?: string;
}

export type TemplateKind =
  | "invitation"
  | "invitation_pdf"
  | "event_details"
  | "rsvp_confirmation"
  | "reminder"
  | "thank_you"
  | "location";

const TEMPLATE_MAP: Record<TemplateKind, string> = {
  invitation: CONFIG.whatsapp.templateName || "wedding_invitation",
  invitation_pdf: "wedding_invitation_pdf",
  event_details: "wedding_event_details",
  rsvp_confirmation: "rsvp_confirmation",
  reminder: "wedding_reminder",
  thank_you: "wedding_thank_you",
  location: "wedding_location"
};

/**
 * Sends one message through the official Meta WhatsApp Business Cloud API.
 * Official endpoint: https://graph.facebook.com/{api-version}/{phone-number-id}/messages
 *
 * Strictly adheres to Meta policies:
 *   - Uses approved templates for business-initiated messages.
 *   - Respects guest opt-out (whatsappConsent === false).
 *   - Never returns "sent" unless Meta Graph API accepted the request.
 *   - Never logs or leaks the Bearer access token.
 */
export async function sendInvitationMessage(params: {
  guestId?: string;
  guestCode?: string;
  to: string;
  guestFullName: string;
  invitationUrl?: string;
  pdfUrl?: string;
  templateType?: TemplateKind;
  language?: "en" | "mr";
  campaignId?: string;
}): Promise<DeliveryResult> {
  const guest = params.guestId
    ? findGuestByIdOrCodeOrToken(params.guestId)
    : undefined;

  if (guest && !guest.whatsappConsent) {
    logWhatsAppMessage({
      campaignId: params.campaignId,
      guestId: guest.id,
      guestCode: guest.guestCode,
      recipientPhone: params.to,
      recipientName: params.guestFullName,
      templateName: TEMPLATE_MAP[params.templateType ?? "invitation"],
      messageType: params.templateType ?? "invitation",
      status: "opted_out",
      errorReason: "Guest has opted out of WhatsApp messages",
      retryCount: 0
    });
    return { status: "opted_out", reason: "guest_opted_out" };
  }

  const templateType = params.templateType ?? "invitation";
  const templateName =
    params.language === "mr" && templateType === "invitation"
      ? "wedding_invitation_mr"
      : TEMPLATE_MAP[templateType];

  if (!whatsappConfigured()) {
    if (guest) {
      logWhatsAppMessage({
        campaignId: params.campaignId,
        guestId: guest.id,
        guestCode: guest.guestCode,
        recipientPhone: params.to,
        recipientName: params.guestFullName,
        templateName,
        messageType: templateType,
        status: "not_configured",
        errorReason: "META_WHATSAPP_TOKEN or META_PHONE_NUMBER_ID not configured in .env",
        retryCount: 0
      });
    }
    return { status: "not_configured", templateUsed: templateName };
  }

  const { accessToken, phoneNumberId, apiVersion } = CONFIG.whatsapp;
  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  const components: Record<string, unknown>[] = [];

  if (templateType === "invitation_pdf" && params.pdfUrl) {
    components.push({
      type: "header",
      parameters: [
        {
          type: "document",
          document: {
            link: params.pdfUrl,
            filename: `Pallavi_Vijay_Wedding_Invitation_${params.guestFullName.replace(/\s+/g, "_")}.pdf`
          }
        }
      ]
    });
  }

  components.push({
    type: "body",
    parameters: [
      { type: "text", text: params.guestFullName },
      { type: "text", text: "10 February 2027" }
    ]
  });

  if (params.invitationUrl) {
    components.push({
      type: "button",
      sub_type: "url",
      index: "0",
      parameters: [{ type: "text", text: params.invitationUrl }]
    });
  }

  const payload = {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: params.to.replace(/\D/g, ""),
    type: "template",
    template: {
      name: templateName,
      language: { code: params.language ?? CONFIG.whatsapp.templateLang },
      components
    }
  };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = (await res.json()) as {
      messages?: { id: string }[];
      error?: { message?: string; code?: number };
    };

    if (!res.ok) {
      const reason = `api_error_${data.error?.code ?? res.status}`;
      console.error("[whatsapp] send rejected", res.status, data.error?.code);
      if (guest) {
        logWhatsAppMessage({
          campaignId: params.campaignId,
          guestId: guest.id,
          guestCode: guest.guestCode,
          recipientPhone: params.to,
          recipientName: params.guestFullName,
          templateName,
          messageType: templateType,
          status: "failed",
          errorReason: reason,
          retryCount: 0
        });
      }
      return { status: "failed", reason, templateUsed: templateName };
    }

    const messageId = data.messages?.[0]?.id;
    if (guest) {
      logWhatsAppMessage({
        campaignId: params.campaignId,
        guestId: guest.id,
        guestCode: guest.guestCode,
        recipientPhone: params.to,
        recipientName: params.guestFullName,
        templateName,
        messageType: templateType,
        metaMessageId: messageId,
        status: "sent",
        retryCount: 0
      });
    }

    return { status: "sent", messageId, templateUsed: templateName };
  } catch (err) {
    console.error("[whatsapp] network failure", (err as Error).name);
    if (guest) {
      logWhatsAppMessage({
        campaignId: params.campaignId,
        guestId: guest.id,
        guestCode: guest.guestCode,
        recipientPhone: params.to,
        recipientName: params.guestFullName,
        templateName,
        messageType: templateType,
        status: "failed",
        errorReason: "network_error",
        retryCount: 0
      });
    }
    return { status: "failed", reason: "network", templateUsed: templateName };
  }
}

/**
 * Controlled Bulk WhatsApp Campaign sender supporting 3,000+ guest records.
 * Enforces opt-in checks, duplicate send prevention, and batch processing.
 */
export async function executeBulkWhatsAppCampaign(options: {
  campaignName: string;
  templateType: TemplateKind;
  language: "en" | "mr";
  guestIds?: string[];
  category?: string;
  familyName?: string;
  batchSize?: number;
  onlyUnsent?: boolean;
}) {
  let candidates: GuestEntity[] = [];
  if (options.guestIds && options.guestIds.length > 0) {
    candidates = options.guestIds
      .map((id) => findGuestByIdOrCodeOrToken(id))
      .filter((g): g is GuestEntity => Boolean(g));
  } else {
    candidates = listAllGuests({
      category: options.category,
      familyName: options.familyName
    });
  }

  // Filter for consent and duplicate prevention
  const eligible = candidates.filter((g) => {
    if (!g.whatsappConsent) return false;
    if (
      options.onlyUnsent &&
      options.templateType === "invitation" &&
      (g.deliveryStatus === "sent" || g.deliveryStatus === "delivered" || g.deliveryStatus === "read")
    ) {
      return false;
    }
    return true;
  });

  const campaign = createCampaignRecord({
    campaignName: options.campaignName,
    templateName: TEMPLATE_MAP[options.templateType],
    language: options.language,
    targetCategory: options.category,
    targetFamily: options.familyName,
    totalRecipients: eligible.length,
    sentCount: 0,
    deliveredCount: 0,
    readCount: 0,
    failedCount: 0,
    status: whatsappConfigured() ? "running" : "failed"
  });

  let sentCount = 0;
  let failedCount = 0;
  let notConfiguredCount = 0;

  const batchSize = Math.min(Math.max(options.batchSize ?? 25, 1), 100);
  for (let i = 0; i < eligible.length; i += batchSize) {
    const batch = eligible.slice(i, i + batchSize);
    for (const guest of batch) {
      const res = await sendInvitationMessage({
        guestId: guest.id,
        guestCode: guest.guestCode,
        to: guest.mobileNumber,
        guestFullName: `${guest.fullName} ${guest.familyName}`.trim(),
        invitationUrl: guest.invitationUrl,
        templateType: options.templateType,
        language: options.language,
        campaignId: campaign.id
      });
      if (res.status === "sent") sentCount += 1;
      else if (res.status === "not_configured") notConfiguredCount += 1;
      else failedCount += 1;
    }
  }

  campaign.sentCount = sentCount;
  campaign.failedCount = failedCount;
  campaign.status = whatsappConfigured() ? "completed" : "failed";
  campaign.completedAt = new Date().toISOString();

  return {
    campaignId: campaign.id,
    whatsappConfigured: whatsappConfigured(),
    totalEligible: eligible.length,
    sentCount,
    failedCount,
    notConfiguredCount,
    status: campaign.status
  };
}
