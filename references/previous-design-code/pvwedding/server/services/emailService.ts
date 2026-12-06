import { CONFIG, resendConfigured } from "../config.js";

export interface EmailSendResult {
  status: "sent" | "not_configured" | "failed";
  id?: string;
  reason?: string;
}

/**
 * Sends transactional wedding emails (Digital Invitations & RSVP Confirmations)
 * via the official Resend API (https://api.resend.com/emails).
 * Never fakes delivery if RESEND_API_KEY is not configured.
 */
export async function sendWeddingEmail(params: {
  to: string;
  subject: string;
  guestName: string;
  invitationUrl: string;
  guestCode: string;
  kind: "invitation" | "rsvp_confirmation";
}): Promise<EmailSendResult> {
  if (!resendConfigured()) {
    return { status: "not_configured", reason: "RESEND_API_KEY is not configured in .env" };
  }

  const html = `
    <div style="background:#080706;color:#F5F0E6;font-family:Georgia,serif;padding:40px 24px;text-align:center;border:1px solid #D6B875;">
      <p style="letter-spacing:0.35em;text-transform:uppercase;color:#B89552;font-size:11px;margin:0 0 12px;">
        Shubh Vivah · 10 February 2027
      </p>
      <h1 style="font-weight:400;letter-spacing:0.18em;color:#D6B875;font-size:28px;margin:0 0 20px;">
        PALLAVI &amp; VIJAY
      </h1>
      <p style="font-size:16px;line-height:1.8;color:#EAE0CE;max-width:480px;margin:0 auto 24px;">
        Dear ${params.guestName},<br/>
        ${
          params.kind === "invitation"
            ? "With the blessings of our families, we warmly invite you to celebrate the wedding of Pallavi Babanrao Gadale &amp; Vijay Landge on 10 February 2027."
            : "Thank you for recording your RSVP for the wedding celebrations of Pallavi &amp; Vijay on 10 February 2027."
        }
      </p>
      <p style="font-size:12px;letter-spacing:0.25em;color:#B89552;margin-bottom:24px;">
        INVITATION ID: ${params.guestCode}
      </p>
      <a href="${params.invitationUrl}" style="display:inline-block;padding:14px 32px;border:1px solid #D6B875;background:#3A101B;color:#F5F0E6;text-decoration:none;letter-spacing:0.25em;font-size:12px;text-transform:uppercase;">
        Open Royal Invitation
      </a>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${CONFIG.resend.apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: CONFIG.resend.fromEmail,
        to: [params.to],
        subject: params.subject,
        html
      })
    });

    const data = (await res.json()) as { id?: string; message?: string };
    if (!res.ok) {
      return { status: "failed", reason: data.message ?? `http_${res.status}` };
    }
    return { status: "sent", id: data.id };
  } catch {
    return { status: "failed", reason: "network_error" };
  }
}
