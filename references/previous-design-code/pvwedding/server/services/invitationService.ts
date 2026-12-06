import type { InvitationInput } from "../lib/schemas.js";
import {
  createGuestRecord,
  findGuestByIdOrCodeOrToken,
  findGuestByPhone,
  listAllGuests,
  updateGuestRecord
} from "../lib/store.js";

export interface GuestRecord {
  invitationId: string;
  guestName: string;
  familyName: string;
  whatsapp: string;
  url: string;
  createdAt: string;
  deliveryStatus: string;
  invitationToken?: string;
  qrCodePayload?: string;
}

/**
 * Bridges backwards-compatible v1 invitation calls with the full persistent
 * Guest Management store so existing routes continue working without change.
 */
export function recordGuest(input: InvitationInput, deliveryStatus: string): GuestRecord {
  const existing = findGuestByPhone(input.whatsapp);
  if (existing) {
    updateGuestRecord(existing.id, {
      deliveryStatus:
        deliveryStatus === "sent"
          ? "sent"
          : deliveryStatus === "failed"
          ? "failed"
          : "not_configured"
    });
    return {
      invitationId: existing.guestCode,
      guestName: existing.fullName,
      familyName: existing.familyName,
      whatsapp: existing.mobileNumber,
      url: existing.invitationUrl,
      createdAt: existing.createdAt,
      deliveryStatus,
      invitationToken: existing.invitationToken,
      qrCodePayload: existing.qrCodePayload
    };
  }

  const created = createGuestRecord(
    {
      fullName: input.guestName,
      familyName: input.familyName,
      mobileNumber: input.whatsapp,
      category: "Relatives",
      accompanyingGuests: 1,
      whatsappConsent: true
    },
    input.invitationId
  );

  const g = created.guest ?? created.existing!;
  if (input.url) {
    updateGuestRecord(g.id, {
      invitationUrl: input.url,
      deliveryStatus:
        deliveryStatus === "sent"
          ? "sent"
          : deliveryStatus === "failed"
          ? "failed"
          : "not_configured"
    });
  }

  return {
    invitationId: g.guestCode,
    guestName: g.fullName,
    familyName: g.familyName,
    whatsapp: g.mobileNumber,
    url: g.invitationUrl,
    createdAt: g.createdAt,
    deliveryStatus,
    invitationToken: g.invitationToken,
    qrCodePayload: g.qrCodePayload
  };
}

export function findGuest(invitationIdOrToken: string): GuestRecord | undefined {
  const g = findGuestByIdOrCodeOrToken(invitationIdOrToken);
  if (!g) return undefined;
  return {
    invitationId: g.guestCode,
    guestName: g.fullName,
    familyName: g.familyName,
    whatsapp: g.mobileNumber,
    url: g.invitationUrl,
    createdAt: g.createdAt,
    deliveryStatus: g.deliveryStatus,
    invitationToken: g.invitationToken,
    qrCodePayload: g.qrCodePayload
  };
}

export function listGuests(): GuestRecord[] {
  return listAllGuests().map((g) => ({
    invitationId: g.guestCode,
    guestName: g.fullName,
    familyName: g.familyName,
    whatsapp: g.mobileNumber,
    url: g.invitationUrl,
    createdAt: g.createdAt,
    deliveryStatus: g.deliveryStatus,
    invitationToken: g.invitationToken,
    qrCodePayload: g.qrCodePayload
  }));
}

/** Guards against a double-submit creating two invitations for one guest. */
export function alreadyInvited(whatsapp: string): boolean {
  const g = findGuestByPhone(whatsapp);
  return Boolean(g && (g.deliveryStatus === "sent" || g.deliveryStatus === "delivered"));
}
