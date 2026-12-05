import { z } from "zod";

/**
 * The server never trusts the browser. These schemas are the real
 * validation; the client-side checks only exist to give faster feedback.
 */

export const GUEST_CATEGORIES = [
  "Bride Family",
  "Groom Family",
  "Relatives",
  "Friends",
  "VIP Guests",
  "Special Guests",
  "Other Guests"
] as const;

export type GuestCategory = (typeof GUEST_CATEGORIES)[number];

const name = z
  .string()
  .trim()
  .min(2)
  .max(80)
  .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s.'&-]*$/u, "invalid name");

const optionalName = z
  .string()
  .trim()
  .max(80)
  .optional()
  .or(z.literal(""));

const phone = z
  .string()
  .trim()
  .transform((v) => v.replace(/\D/g, ""))
  .refine((v) => v.length >= 8 && v.length <= 15, "invalid phone");

const freeText = z
  .string()
  .trim()
  .max(800)
  // strip control characters and angle brackets before anything is stored or forwarded
  .transform((v) => v.replace(/[\u0000-\u001F\u007F<>]/g, ""));

export const loginSchema = z.object({
  email: z.string().trim().max(120).optional().or(z.literal("")),
  password: z.string().min(3).max(128),
  role: z.enum(["super_admin", "family_admin", "checkin_staff"]).optional()
});

export const guestCreateSchema = z.object({
  fullName: name,
  fullNameMr: optionalName,
  familyName: name,
  mobileNumber: phone,
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  address: freeText.optional(),
  category: z.enum(GUEST_CATEGORIES).default("Relatives"),
  accompanyingGuests: z.coerce.number().int().min(1).max(25).default(1),
  dietaryPreferences: z.string().trim().max(120).optional().or(z.literal("")),
  whatsappConsent: z.boolean().default(true)
});

export const guestUpdateSchema = guestCreateSchema.partial().extend({
  rsvpStatus: z.enum(["pending", "confirmed", "maybe", "declined"]).optional(),
  invitationStatus: z.enum(["pending", "created", "sent", "opened"]).optional(),
  deliveryStatus: z
    .enum(["not_sent", "queued", "sent", "delivered", "read", "failed", "not_configured"])
    .optional(),
  checkedIn: z.boolean().optional()
});

export const guestImportSchema = z.object({
  guests: z.array(guestCreateSchema).min(1).max(5000),
  skipDuplicates: z.boolean().default(true)
});

export const invitationSchema = z.object({
  guestName: name,
  familyName: name,
  whatsapp: phone,
  invitationId: z.string().trim().regex(/^[A-Z0-9-]{4,16}$/),
  url: z.string().url().max(500)
});

export const invitationGenerateSchema = z.object({
  guestId: z.string().trim().optional(),
  fullName: name.optional(),
  familyName: name.optional(),
  mobileNumber: phone.optional(),
  category: z.enum(GUEST_CATEGORIES).optional()
});

export const rsvpSchema = z.object({
  guestId: z.string().trim().optional(),
  invitationToken: z.string().trim().optional(),
  guestName: name,
  familyName: name,
  whatsapp: phone,
  email: z.string().trim().email().max(120).optional().or(z.literal("")),
  attendance: z.enum(["yes", "maybe", "no"]),
  accompanyingGuests: z.coerce.number().int().min(1).max(25).default(1),
  events: z.array(z.string().trim().max(40)).max(10).default([]),
  dietaryPreferences: z.string().trim().max(120).optional().or(z.literal("")),
  message: freeText.optional()
});

export const whatsappSendSchema = z.object({
  guestId: z.string().trim().optional(),
  to: phone,
  guestFullName: name,
  familyName: optionalName,
  invitationUrl: z.string().url().max(500).optional(),
  pdfUrl: z.string().url().max(500).optional(),
  templateType: z
    .enum([
      "invitation",
      "invitation_pdf",
      "event_details",
      "rsvp_confirmation",
      "reminder",
      "thank_you",
      "location"
    ])
    .default("invitation"),
  language: z.enum(["en", "mr"]).default("en")
});

export const whatsappBulkSendSchema = z.object({
  campaignName: z.string().trim().min(2).max(140),
  templateType: z
    .enum([
      "invitation",
      "invitation_pdf",
      "event_details",
      "rsvp_confirmation",
      "reminder",
      "thank_you",
      "location"
    ])
    .default("invitation"),
  language: z.enum(["en", "mr"]).default("en"),
  guestIds: z.array(z.string().trim()).optional(),
  category: z.enum(GUEST_CATEGORIES).optional(),
  familyName: z.string().trim().optional(),
  batchSize: z.coerce.number().int().min(1).max(100).default(25),
  onlyUnsent: z.boolean().default(true)
});

export const checkinSchema = z.object({
  qrPayload: z.string().trim().optional(),
  guestCode: z.string().trim().optional(),
  guestId: z.string().trim().optional(),
  eventKey: z.enum(["haldi", "mehndi", "sangeet", "reception", "vivah"]).default("vivah"),
  attendeesCount: z.coerce.number().int().min(1).max(25).optional(),
  verifiedBy: z.string().trim().max(80).default("Gate Desk")
});

export const aiChatSchema = z.object({
  message: z.string().trim().min(1).max(500),
  lang: z.enum(["en", "mr"]).default("en"),
  guestName: z.string().trim().max(80).optional()
});

export type InvitationInput = z.infer<typeof invitationSchema>;
export type RsvpInput = z.infer<typeof rsvpSchema>;
export type GuestCreateInput = z.infer<typeof guestCreateSchema>;
