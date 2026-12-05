import { Router } from "express";
import {
  guestCreateSchema,
  guestImportSchema,
  guestUpdateSchema
} from "../lib/schemas.js";
import {
  bulkImportGuests,
  createGuestRecord,
  deleteGuestRecord,
  findGuestByIdOrCodeOrToken,
  listAllGuests,
  recordAudit,
  updateGuestRecord
} from "../lib/store.js";

export const guestsRouter = Router();

/** GET /api/guests — List and filter guests (supports 3,000+ records). */
guestsRouter.get("/guests", (req, res) => {
  const guests = listAllGuests({
    search: typeof req.query.search === "string" ? req.query.search : undefined,
    category: typeof req.query.category === "string" ? req.query.category : undefined,
    rsvpStatus: typeof req.query.rsvpStatus === "string" ? req.query.rsvpStatus : undefined,
    deliveryStatus:
      typeof req.query.deliveryStatus === "string" ? req.query.deliveryStatus : undefined,
    familyName: typeof req.query.familyName === "string" ? req.query.familyName : undefined,
    checkedIn:
      req.query.checkedIn === "true"
        ? true
        : req.query.checkedIn === "false"
        ? false
        : undefined
  });

  res.json({ ok: true, count: guests.length, guests });
});

/** POST /api/guests — Add a new guest with automatic duplicate mobile detection. */
guestsRouter.post("/guests", (req, res) => {
  const parsed = guestCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      message: "Invalid guest details.",
      issues: parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`)
    });
  }

  const created = createGuestRecord(parsed.data);
  if (created.duplicate) {
    return res.status(409).json({
      ok: false,
      status: "duplicate_mobile",
      message: "A guest with this mobile number already exists.",
      existingGuestCode: created.existing?.guestCode
    });
  }

  recordAudit("admin", "super_admin", "GUEST_CREATED", "guest", created.guest?.guestCode);
  return res.status(201).json({ ok: true, guest: created.guest });
});

/** PUT /api/guests/:id — Update an existing guest. */
guestsRouter.put("/guests/:id", (req, res) => {
  const parsed = guestUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      message: "Invalid update payload."
    });
  }

  try {
    const updated = updateGuestRecord(String(req.params.id), parsed.data);
    if (!updated) {
      return res.status(404).json({ ok: false, message: "Guest not found." });
    }
    recordAudit("admin", "super_admin", "GUEST_UPDATED", "guest", updated.guestCode);
    return res.json({ ok: true, guest: updated });
  } catch (err) {
    if ((err as Error).message === "DUPLICATE_MOBILE") {
      return res.status(409).json({
        ok: false,
        message: "Another guest already uses this mobile number."
      });
    }
    throw err;
  }
});

/** DELETE /api/guests/:id — Delete a guest record. */
guestsRouter.delete("/guests/:id", (req, res) => {
  const target = findGuestByIdOrCodeOrToken(String(req.params.id));
  const ok = deleteGuestRecord(String(req.params.id));
  if (!ok) {
    return res.status(404).json({ ok: false, message: "Guest not found." });
  }
  recordAudit("admin", "super_admin", "GUEST_DELETED", "guest", target?.guestCode ?? String(req.params.id));
  return res.json({ ok: true });
});

/** POST /api/guests/import — Bulk import up to 5,000 guests from CSV/Excel JSON rows. */
guestsRouter.post("/guests/import", (req, res) => {
  const parsed = guestImportSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({
      ok: false,
      message: "Invalid CSV/bulk guest data.",
      issues: parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`)
    });
  }

  const summary = bulkImportGuests(parsed.data.guests, parsed.data.skipDuplicates);
  recordAudit("admin", "super_admin", "GUEST_BULK_IMPORT", "guests", undefined, {
    imported: summary.imported,
    skipped: summary.skipped
  });

  return res.status(201).json({
    ok: true,
    imported: summary.imported,
    skipped: summary.skipped,
    duplicates: summary.duplicates,
    guests: summary.created
  });
});

/** GET /api/guests/export — Export guest database as CSV. */
guestsRouter.get("/guests/export", (_req, res) => {
  const guests = listAllGuests();
  const headers = [
    "GuestCode",
    "FullName",
    "FamilyName",
    "MobileNumber",
    "Email",
    "Category",
    "InvitationStatus",
    "RsvpStatus",
    "AccompanyingGuests",
    "DietaryPreferences",
    "WhatsAppConsent",
    "DeliveryStatus",
    "CheckedIn",
    "InvitationURL"
  ];

  const escapeCsv = (val: unknown) => {
    const str = String(val ?? "");
    if (/[",\n]/.test(str)) return `"${str.replace(/"/g, '""')}"`;
    return str;
  };

  const rows = guests.map((g) =>
    [
      g.guestCode,
      g.fullName,
      g.familyName,
      g.mobileNumber,
      g.email ?? "",
      g.category,
      g.invitationStatus,
      g.rsvpStatus,
      g.accompanyingGuests,
      g.dietaryPreferences ?? "",
      g.whatsappConsent ? "Yes" : "No",
      g.deliveryStatus,
      g.checkedIn ? "Yes" : "No",
      g.invitationUrl
    ]
      .map(escapeCsv)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");
  res.setHeader("Content-Type", "text/csv; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="Pallavi_Vijay_Guests_2027.csv"');
  res.send(csv);
});
