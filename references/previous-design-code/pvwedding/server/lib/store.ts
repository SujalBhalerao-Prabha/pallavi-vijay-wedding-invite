import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { randomUUID } from "node:crypto";
import { CONFIG, supabaseConfigured } from "../config.js";
import { generateInvitationToken, generateQrPayload } from "./security.js";
import type { GuestCategory, GuestCreateInput, RsvpInput } from "./schemas.js";

export interface GuestEntity {
  id: string;
  guestCode: string; // e.g. GUEST-1024
  invitationToken: string; // Cryptographic URL-safe token
  fullName: string;
  fullNameMr?: string;
  familyName: string;
  mobileNumber: string; // digits only
  email?: string;
  address?: string;
  category: GuestCategory;
  invitationUrl: string;
  invitationStatus: "pending" | "created" | "sent" | "opened";
  rsvpStatus: "pending" | "confirmed" | "maybe" | "declined";
  accompanyingGuests: number;
  attendingEvents: string[];
  dietaryPreferences?: string;
  guestMessage?: string;
  whatsappConsent: boolean;
  whatsappOptedOutAt?: string;
  deliveryStatus: "not_sent" | "queued" | "sent" | "delivered" | "read" | "failed" | "not_configured";
  lastMessageId?: string;
  checkedIn: boolean;
  checkedInAt?: string;
  checkedInBy?: string;
  checkedInEvent?: string;
  qrCodePayload: string;
  createdAt: string;
  updatedAt: string;
}

export interface WhatsAppMessageLog {
  id: string;
  campaignId?: string;
  guestId: string;
  guestCode: string;
  recipientPhone: string;
  recipientName: string;
  templateName: string;
  messageType: string;
  metaMessageId?: string;
  status: "queued" | "sent" | "delivered" | "read" | "failed" | "not_configured" | "opted_out";
  errorReason?: string;
  retryCount: number;
  sentAt: string;
  deliveredAt?: string;
  readAt?: string;
}

export interface WhatsAppCampaignRecord {
  id: string;
  campaignName: string;
  templateName: string;
  language: "en" | "mr";
  targetCategory?: string;
  targetFamily?: string;
  totalRecipients: number;
  sentCount: number;
  deliveredCount: number;
  readCount: number;
  failedCount: number;
  status: "draft" | "running" | "completed" | "failed";
  createdAt: string;
  completedAt?: string;
}

export interface WhatsAppTemplateRecord {
  id: string;
  templateName: string;
  category: "UTILITY" | "MARKETING";
  language: "en" | "mr";
  bodyText: string;
  approvalStatus: "APPROVED" | "PENDING";
}

export interface CheckinRecord {
  id: string;
  guestId: string;
  guestCode: string;
  fullName: string;
  familyName: string;
  category: GuestCategory;
  eventKey: string;
  attendeesCheckedIn: number;
  verifiedBy: string;
  verificationMethod: "qr_scan" | "manual_lookup";
  checkedInAt: string;
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: string;
  action: string;
  targetType?: string;
  targetId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface EventScheduleConfig {
  key: "haldi" | "mehndi" | "sangeet" | "reception" | "vivah";
  titleEn: string;
  titleMr: string;
  date: string;
  time: string;
  venue: string;
  mapUrl: string;
  dressCodeEn: string;
  dressCodeMr: string;
}

interface DatabaseSchema {
  nextGuestSeq: number;
  guests: GuestEntity[];
  whatsappMessages: WhatsAppMessageLog[];
  whatsappCampaigns: WhatsAppCampaignRecord[];
  whatsappTemplates: WhatsAppTemplateRecord[];
  checkins: CheckinRecord[];
  auditLogs: AuditLogEntry[];
  eventSchedules: EventScheduleConfig[];
  venueConfig: {
    nameEn: string;
    nameMr: string;
    addressEn: string;
    addressMr: string;
    mapUrl: string;
    rsvpDeadline: string;
  };
  aiSettings: {
    enabled: boolean;
    assistantNameEn: string;
    assistantNameMr: string;
    strictGroundedMode: boolean;
    welcomePromptEn: string;
    welcomePromptMr: string;
  };
}

const DATA_FILE = join(process.cwd(), "server", "data", "ecosystem-db.json");

const DEFAULT_TEMPLATES: WhatsAppTemplateRecord[] = [
  {
    id: "tpl-1",
    templateName: "wedding_invitation",
    category: "UTILITY",
    language: "en",
    bodyText:
      "Hello {{guest_name}} ❤️\nWe are delighted to invite you to celebrate the wedding of Pallavi & Vijay.\nWedding Date: 10 February 2027\nYour presence would make our celebration even more special.\nView your personal wedding invitation:\n{{invitation_url}}\nWith love,\nPallavi & Vijay Family.",
    approvalStatus: "APPROVED"
  },
  {
    id: "tpl-2",
    templateName: "wedding_invitation_mr",
    category: "UTILITY",
    language: "mr",
    bodyText:
      "सप्रेम नमस्कार {{guest_name}} ❤️\nआमच्या कुटुंबीयांच्या आशीर्वादाने पल्लवी आणि विजय यांच्या शुभविवाह सोहळ्यास आपणास सादर निमंत्रण.\nविवाह दिनांक: १० फेब्रुवारी २०२७\nआपले वैयक्तिक निमंत्रण पहा:\n{{invitation_url}}\nस्नेहपूर्वक,\nगडाळे आणि लांडगे परिवार.",
    approvalStatus: "APPROVED"
  },
  {
    id: "tpl-3",
    templateName: "rsvp_confirmation",
    category: "UTILITY",
    language: "en",
    bodyText:
      "Dear {{guest_name}}, thank you for confirming your RSVP for Pallavi & Vijay's Wedding (10 February 2027). Your digital entry pass & QR code are available at {{invitation_url}}.",
    approvalStatus: "APPROVED"
  },
  {
    id: "tpl-4",
    templateName: "wedding_reminder",
    category: "UTILITY",
    language: "en",
    bodyText:
      "Warm reminder {{guest_name}} ✨ We look forward to welcoming you to Pallavi & Vijay's wedding celebrations on 10 February 2027. Keep your QR code handy: {{invitation_url}}",
    approvalStatus: "APPROVED"
  },
  {
    id: "tpl-5",
    templateName: "wedding_thank_you",
    category: "UTILITY",
    language: "en",
    bodyText:
      "Dear {{guest_name}}, thank you from the bottom of our hearts for blessing Pallavi & Vijay with your presence and warm wishes. — The Gadale & Landge Families",
    approvalStatus: "APPROVED"
  }
];

const DEFAULT_EVENT_SCHEDULES: EventScheduleConfig[] = [
  {
    key: "haldi",
    titleEn: "Haldi",
    titleMr: "हळद",
    date: "8 February 2027",
    time: "10:00 AM Onwards",
    venue: "",
    mapUrl: "",
    dressCodeEn: "Shades of Marigold Yellow & Ivory",
    dressCodeMr: "पिवळा आणि आयव्हरी पारंपरिक पोशाख"
  },
  {
    key: "mehndi",
    titleEn: "Mehndi",
    titleMr: "मेहंदी",
    date: "8 February 2027",
    time: "4:30 PM Onwards",
    venue: "",
    mapUrl: "",
    dressCodeEn: "Emerald Green & Festive Gold",
    dressCodeMr: "हिरवा आणि सोनेरी उत्सवी पोशाख"
  },
  {
    key: "sangeet",
    titleEn: "Sangeet",
    titleMr: "संगीत",
    date: "9 February 2027",
    time: "7:00 PM Onwards",
    venue: "",
    mapUrl: "",
    dressCodeEn: "Royal Indo-Western & Shimmer",
    dressCodeMr: "इंडो-वेस्टर्न आणि शाही पोशाख"
  },
  {
    key: "reception",
    titleEn: "Reception",
    titleMr: "स्वागत समारंभ",
    date: "9 February 2027",
    time: "8:30 PM Onwards",
    venue: "",
    mapUrl: "",
    dressCodeEn: "Black Tie / Royal Evening Ethnic",
    dressCodeMr: "शाही संध्याकाळचा पारंपरिक पोशाख"
  },
  {
    key: "vivah",
    titleEn: "Vivah Sohala",
    titleMr: "विवाह सोहळा",
    date: "10 February 2027",
    time: "11:45 AM (Shubh Muhurtham)",
    venue: "",
    mapUrl: "",
    dressCodeEn: "Traditional Paithani, Silk Sarees & Sherwani",
    dressCodeMr: "पारंपरिक पैठणी, रेशमी साडी आणि शेरवानी"
  }
];

function createEmptyDb(): DatabaseSchema {
  return {
    nextGuestSeq: 1024,
    guests: [],
    whatsappMessages: [],
    whatsappCampaigns: [],
    whatsappTemplates: DEFAULT_TEMPLATES,
    checkins: [],
    auditLogs: [],
    eventSchedules: DEFAULT_EVENT_SCHEDULES,
    venueConfig: {
      nameEn: "",
      nameMr: "",
      addressEn: "",
      addressMr: "",
      mapUrl: "",
      rsvpDeadline: "2027-02-01"
    },
    aiSettings: {
      enabled: true,
      assistantNameEn: "Pallavi & Vijay Wedding Assistant",
      assistantNameMr: "पल्लवी आणि विजय विवाह सहाय्यक",
      strictGroundedMode: true,
      welcomePromptEn:
        "Namaste! I am the Pallavi & Vijay Wedding Assistant. Ask me about the wedding date (10 February 2027), ceremonies, dress codes, RSVP, or your digital invitation.",
      welcomePromptMr:
        "नमस्कार! मी पल्लवी आणि विजय विवाह सहाय्यक आहे. आपण मला विवाहाची तारीख (१० फेब्रुवारी २०२७), कार्यक्रम, ड्रेस कोड किंवा उपस्थिती (RSVP) बद्दल विचारू शकता."
    }
  };
}

let dbCache: DatabaseSchema | null = null;

function loadDb(): DatabaseSchema {
  if (dbCache) return dbCache;
  try {
    if (existsSync(DATA_FILE)) {
      const raw = readFileSync(DATA_FILE, "utf8");
      dbCache = { ...createEmptyDb(), ...(JSON.parse(raw) as Partial<DatabaseSchema>) };
      return dbCache;
    }
  } catch (err) {
    console.warn("[store] Failed to load existing DB file, initializing fresh:", (err as Error).message);
  }
  dbCache = createEmptyDb();
  saveDb();
  return dbCache;
}

function saveDb(): void {
  if (!dbCache) return;
  try {
    const dir = dirname(DATA_FILE);
    if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
    writeFileSync(DATA_FILE, JSON.stringify(dbCache, null, 2), "utf8");
  } catch (err) {
    console.error("[store] Could not persist DB file:", (err as Error).message);
  }
}

/** Optional non-blocking sync to Supabase REST API when SUPABASE_URL + SERVICE_ROLE_KEY are set. */
async function syncGuestToSupabase(guest: GuestEntity): Promise<void> {
  if (!supabaseConfigured()) return;
  try {
    await fetch(`${CONFIG.supabase.url}/rest/v1/guests`, {
      method: "POST",
      headers: {
        apikey: CONFIG.supabase.serviceRoleKey,
        Authorization: `Bearer ${CONFIG.supabase.serviceRoleKey}`,
        "Content-Type": "application/json",
        Prefer: "resolution=merge-duplicates"
      },
      body: JSON.stringify({
        id: guest.id,
        guest_code: guest.guestCode,
        invitation_token: guest.invitationToken,
        full_name: guest.fullName,
        full_name_mr: guest.fullNameMr ?? null,
        family_name: guest.familyName,
        mobile_number: guest.mobileNumber,
        email: guest.email ?? null,
        address: guest.address ?? null,
        category: guest.category,
        invitation_url: guest.invitationUrl,
        invitation_status: guest.invitationStatus,
        rsvp_status: guest.rsvpStatus,
        accompanying_guests: guest.accompanyingGuests,
        attending_events: guest.attendingEvents,
        dietary_preferences: guest.dietaryPreferences ?? null,
        guest_message: guest.guestMessage ?? null,
        whatsapp_consent: guest.whatsappConsent,
        delivery_status: guest.deliveryStatus,
        checked_in: guest.checkedIn,
        checked_in_at: guest.checkedInAt ?? null,
        qr_code_payload: guest.qrCodePayload
      })
    });
  } catch (err) {
    console.error("[supabase] background sync error:", (err as Error).message);
  }
}

export function recordAudit(
  actor: string,
  role: string,
  action: string,
  targetType?: string,
  targetId?: string,
  metadata?: Record<string, unknown>
): void {
  const db = loadDb();
  db.auditLogs.unshift({
    id: randomUUID(),
    actor,
    role,
    action,
    targetType,
    targetId,
    metadata,
    createdAt: new Date().toISOString()
  });
  if (db.auditLogs.length > 500) db.auditLogs.length = 500;
  saveDb();
}

export function listAllGuests(filters?: {
  search?: string;
  category?: string;
  rsvpStatus?: string;
  deliveryStatus?: string;
  familyName?: string;
  checkedIn?: boolean;
}): GuestEntity[] {
  const db = loadDb();
  let list = [...db.guests];
  if (!filters) return list;

  if (filters.category && filters.category !== "ALL") {
    list = list.filter((g) => g.category === filters.category);
  }
  if (filters.rsvpStatus && filters.rsvpStatus !== "ALL") {
    list = list.filter((g) => g.rsvpStatus === filters.rsvpStatus);
  }
  if (filters.deliveryStatus && filters.deliveryStatus !== "ALL") {
    list = list.filter((g) => g.deliveryStatus === filters.deliveryStatus);
  }
  if (filters.familyName) {
    const fn = filters.familyName.toLowerCase();
    list = list.filter((g) => g.familyName.toLowerCase().includes(fn));
  }
  if (typeof filters.checkedIn === "boolean") {
    list = list.filter((g) => g.checkedIn === filters.checkedIn);
  }
  if (filters.search) {
    const q = filters.search.trim().toLowerCase();
    list = list.filter(
      (g) =>
        g.fullName.toLowerCase().includes(q) ||
        g.familyName.toLowerCase().includes(q) ||
        g.guestCode.toLowerCase().includes(q) ||
        g.mobileNumber.includes(q) ||
        (g.email ?? "").toLowerCase().includes(q)
    );
  }
  return list;
}

export function findGuestByIdOrCodeOrToken(identifier: string): GuestEntity | undefined {
  const db = loadDb();
  const cleanId = identifier.trim();
  const upper = cleanId.toUpperCase();
  return db.guests.find(
    (g) =>
      g.id === cleanId ||
      g.guestCode.toUpperCase() === upper ||
      g.invitationToken === cleanId ||
      g.qrCodePayload === cleanId
  );
}

export function findGuestByPhone(mobileNumber: string): GuestEntity | undefined {
  const digits = mobileNumber.replace(/\D/g, "");
  return loadDb().guests.find((g) => g.mobileNumber === digits);
}

export function createGuestRecord(
  input: GuestCreateInput,
  customCode?: string
): { guest?: GuestEntity; duplicate?: boolean; existing?: GuestEntity } {
  const db = loadDb();
  const digits = input.mobileNumber.replace(/\D/g, "");
  const existing = db.guests.find((g) => g.mobileNumber === digits);
  if (existing) {
    return { duplicate: true, existing };
  }

  const guestCode = customCode ? customCode.toUpperCase() : `GUEST-${db.nextGuestSeq++}`;
  const invitationToken = generateInvitationToken();
  const siteBase = CONFIG.siteUrl.replace(/\/$/, "");
  const invitationUrl = `${siteBase}/invite/${guestCode}?token=${invitationToken}`;
  const qrCodePayload = generateQrPayload(guestCode, invitationToken);
  const now = new Date().toISOString();

  const guest: GuestEntity = {
    id: randomUUID(),
    guestCode,
    invitationToken,
    fullName: input.fullName.trim(),
    fullNameMr: input.fullNameMr?.trim() || undefined,
    familyName: input.familyName.trim(),
    mobileNumber: digits,
    email: input.email?.trim() || undefined,
    address: input.address?.trim() || undefined,
    category: input.category ?? "Relatives",
    invitationUrl,
    invitationStatus: "created",
    rsvpStatus: "pending",
    accompanyingGuests: input.accompanyingGuests ?? 1,
    attendingEvents: ["vivah"],
    dietaryPreferences: input.dietaryPreferences?.trim() || undefined,
    whatsappConsent: input.whatsappConsent ?? true,
    deliveryStatus: "not_sent",
    checkedIn: false,
    qrCodePayload,
    createdAt: now,
    updatedAt: now
  };

  db.guests.unshift(guest);
  saveDb();
  void syncGuestToSupabase(guest);
  return { guest };
}

export function updateGuestRecord(
  idOrCode: string,
  patch: Partial<GuestEntity>
): GuestEntity | null {
  const db = loadDb();
  const guest = findGuestByIdOrCodeOrToken(idOrCode);
  if (!guest) return null;

  if (patch.mobileNumber) {
    const digits = patch.mobileNumber.replace(/\D/g, "");
    const conflict = db.guests.find((g) => g.mobileNumber === digits && g.id !== guest.id);
    if (conflict) {
      throw new Error("DUPLICATE_MOBILE");
    }
    patch.mobileNumber = digits;
  }

  Object.assign(guest, patch, { updatedAt: new Date().toISOString() });
  saveDb();
  void syncGuestToSupabase(guest);
  return guest;
}

export function deleteGuestRecord(idOrCode: string): boolean {
  const db = loadDb();
  const idx = db.guests.findIndex(
    (g) => g.id === idOrCode || g.guestCode.toUpperCase() === idOrCode.toUpperCase()
  );
  if (idx === -1) return false;
  db.guests.splice(idx, 1);
  saveDb();
  return true;
}

export function bulkImportGuests(
  rows: GuestCreateInput[],
  skipDuplicates = true
): { imported: number; skipped: number; duplicates: string[]; created: GuestEntity[] } {
  let imported = 0;
  let skipped = 0;
  const duplicates: string[] = [];
  const created: GuestEntity[] = [];

  for (const row of rows) {
    const res = createGuestRecord(row);
    if (res.duplicate) {
      skipped += 1;
      duplicates.push(row.mobileNumber);
      if (!skipDuplicates) break;
    } else if (res.guest) {
      imported += 1;
      created.push(res.guest);
    }
  }
  return { imported, skipped, duplicates, created };
}

export function recordRsvpSubmission(input: RsvpInput): {
  guest: GuestEntity;
  isUpdate: boolean;
} {
  const db = loadDb();
  let guest =
    (input.guestId ? findGuestByIdOrCodeOrToken(input.guestId) : undefined) ||
    (input.invitationToken ? findGuestByIdOrCodeOrToken(input.invitationToken) : undefined) ||
    findGuestByPhone(input.whatsapp);

  const isUpdate = Boolean(guest && guest.rsvpStatus !== "pending");
  const mappedStatus: GuestEntity["rsvpStatus"] =
    input.attendance === "yes"
      ? "confirmed"
      : input.attendance === "maybe"
      ? "maybe"
      : "declined";

  if (!guest) {
    const created = createGuestRecord({
      fullName: input.guestName,
      familyName: input.familyName,
      mobileNumber: input.whatsapp,
      email: input.email,
      category: "Other Guests",
      accompanyingGuests: input.attendance === "no" ? 0 : input.accompanyingGuests ?? 1,
      dietaryPreferences: input.dietaryPreferences,
      whatsappConsent: true
    });
    guest = created.guest ?? created.existing!;
  }

  guest.rsvpStatus = mappedStatus;
  guest.accompanyingGuests =
    input.attendance === "no" ? 0 : Math.max(1, input.accompanyingGuests ?? guest.accompanyingGuests);
  guest.attendingEvents = input.attendance === "no" ? [] : input.events.length ? input.events : ["vivah"];
  if (input.email) guest.email = input.email;
  if (input.dietaryPreferences !== undefined) guest.dietaryPreferences = input.dietaryPreferences;
  if (input.message !== undefined) guest.guestMessage = input.message;
  guest.updatedAt = new Date().toISOString();

  saveDb();
  void syncGuestToSupabase(guest);
  return { guest, isUpdate };
}

export function recordCheckin(params: {
  guest: GuestEntity;
  eventKey: string;
  attendeesCount?: number;
  verifiedBy: string;
  method: "qr_scan" | "manual_lookup";
}): { alreadyCheckedIn: boolean; record: CheckinRecord } {
  const db = loadDb();
  const existing = db.checkins.find(
    (c) => c.guestId === params.guest.id && c.eventKey === params.eventKey
  );
  if (existing) {
    return { alreadyCheckedIn: true, record: existing };
  }

  const now = new Date().toISOString();
  const record: CheckinRecord = {
    id: randomUUID(),
    guestId: params.guest.id,
    guestCode: params.guest.guestCode,
    fullName: params.guest.fullName,
    familyName: params.guest.familyName,
    category: params.guest.category,
    eventKey: params.eventKey,
    attendeesCheckedIn: params.attendeesCount ?? Math.max(1, params.guest.accompanyingGuests),
    verifiedBy: params.verifiedBy,
    verificationMethod: params.method,
    checkedInAt: now
  };

  params.guest.checkedIn = true;
  params.guest.checkedInAt = now;
  params.guest.checkedInBy = params.verifiedBy;
  params.guest.checkedInEvent = params.eventKey;
  params.guest.updatedAt = now;

  db.checkins.unshift(record);
  saveDb();
  void syncGuestToSupabase(params.guest);
  return { alreadyCheckedIn: false, record };
}

export function logWhatsAppMessage(entry: Omit<WhatsAppMessageLog, "id" | "sentAt">): WhatsAppMessageLog {
  const db = loadDb();
  const record: WhatsAppMessageLog = {
    ...entry,
    id: randomUUID(),
    sentAt: new Date().toISOString()
  };
  db.whatsappMessages.unshift(record);
  const guest = findGuestByIdOrCodeOrToken(entry.guestId);
  if (guest) {
    guest.deliveryStatus =
      entry.status === "opted_out" ? "failed" : entry.status;
    if (entry.status === "sent" || entry.status === "delivered") {
      guest.invitationStatus = "sent";
    }
    if (entry.metaMessageId) guest.lastMessageId = entry.metaMessageId;
    guest.updatedAt = new Date().toISOString();
  }
  saveDb();
  return record;
}

export function updateWhatsAppMessageStatusByMetaId(
  metaMessageId: string,
  newStatus: "sent" | "delivered" | "read" | "failed",
  errorReason?: string
): boolean {
  const db = loadDb();
  const msg = db.whatsappMessages.find((m) => m.metaMessageId === metaMessageId);
  if (!msg) return false;
  msg.status = newStatus;
  if (errorReason) msg.errorReason = errorReason;
  const now = new Date().toISOString();
  if (newStatus === "delivered") msg.deliveredAt = now;
  if (newStatus === "read") msg.readAt = now;

  const guest = findGuestByIdOrCodeOrToken(msg.guestId);
  if (guest) {
    guest.deliveryStatus = newStatus;
    if (newStatus === "read") guest.invitationStatus = "opened";
    guest.updatedAt = now;
  }
  saveDb();
  return true;
}

export function handleGuestOptOut(phoneDigits: string): boolean {
  const guest = findGuestByPhone(phoneDigits);
  if (!guest) return false;
  guest.whatsappConsent = false;
  guest.whatsappOptedOutAt = new Date().toISOString();
  saveDb();
  return true;
}

export function createCampaignRecord(
  data: Omit<WhatsAppCampaignRecord, "id" | "createdAt">
): WhatsAppCampaignRecord {
  const db = loadDb();
  const record: WhatsAppCampaignRecord = {
    ...data,
    id: randomUUID(),
    createdAt: new Date().toISOString()
  };
  db.whatsappCampaigns.unshift(record);
  saveDb();
  return record;
}

export function listWhatsAppMessages(): WhatsAppMessageLog[] {
  return loadDb().whatsappMessages;
}

export function listWhatsAppCampaigns(): WhatsAppCampaignRecord[] {
  return loadDb().whatsappCampaigns;
}

export function listWhatsAppTemplates(): WhatsAppTemplateRecord[] {
  return loadDb().whatsappTemplates;
}

export function listCheckins(): CheckinRecord[] {
  return loadDb().checkins;
}

export function listAuditLogs(): AuditLogEntry[] {
  return loadDb().auditLogs;
}

export function getEventSchedules(): EventScheduleConfig[] {
  return loadDb().eventSchedules;
}

export function updateEventSchedules(schedules: EventScheduleConfig[]): EventScheduleConfig[] {
  const db = loadDb();
  db.eventSchedules = schedules;
  saveDb();
  return db.eventSchedules;
}

export function getVenueConfig() {
  return loadDb().venueConfig;
}

export function updateVenueConfig(patch: Partial<DatabaseSchema["venueConfig"]>) {
  const db = loadDb();
  db.venueConfig = { ...db.venueConfig, ...patch };
  saveDb();
  return db.venueConfig;
}

export function getAiSettings() {
  return loadDb().aiSettings;
}

export function updateAiSettings(patch: Partial<DatabaseSchema["aiSettings"]>) {
  const db = loadDb();
  db.aiSettings = { ...db.aiSettings, ...patch };
  saveDb();
  return db.aiSettings;
}

export function computeDashboardAnalytics() {
  const db = loadDb();
  const guests = db.guests;
  const messages = db.whatsappMessages;
  const checkins = db.checkins;

  const totalGuests = guests.length;
  const invitationsGenerated = guests.filter((g) => Boolean(g.invitationUrl)).length;
  const whatsappMessagesSent = messages.filter((m) =>
    ["sent", "delivered", "read"].includes(m.status)
  ).length;
  const messagesDelivered = messages.filter((m) =>
    ["delivered", "read"].includes(m.status)
  ).length;
  const failedMessages = messages.filter((m) => m.status === "failed").length;

  const rsvpConfirmed = guests.filter((g) => g.rsvpStatus === "confirmed").length;
  const rsvpDeclined = guests.filter((g) => g.rsvpStatus === "declined").length;
  const rsvpMaybe = guests.filter((g) => g.rsvpStatus === "maybe").length;
  const rsvpPending = guests.filter((g) => g.rsvpStatus === "pending").length;

  const totalExpectedAttendees = guests
    .filter((g) => g.rsvpStatus === "confirmed" || g.rsvpStatus === "maybe")
    .reduce((sum, g) => sum + Math.max(1, g.accompanyingGuests), 0);

  const qrCheckins = guests.filter((g) => g.checkedIn).length;

  // Category distribution
  const categoryDistribution: Record<string, number> = {};
  for (const g of guests) {
    categoryDistribution[g.category] = (categoryDistribution[g.category] ?? 0) + 1;
  }

  // Event-wise expected attendance
  const eventAttendance: Record<string, number> = {
    haldi: 0,
    mehndi: 0,
    sangeet: 0,
    reception: 0,
    vivah: 0
  };
  for (const g of guests) {
    if (g.rsvpStatus === "confirmed" || g.rsvpStatus === "maybe") {
      for (const ev of g.attendingEvents) {
        if (eventAttendance[ev] !== undefined) {
          eventAttendance[ev] += Math.max(1, g.accompanyingGuests);
        }
      }
    }
  }

  // Family-wise aggregation
  const familyMap = new Map<
    string,
    { familyName: string; invitedMembers: number; confirmedAttendees: number; checkedIn: number }
  >();
  for (const g of guests) {
    const current = familyMap.get(g.familyName) ?? {
      familyName: g.familyName,
      invitedMembers: 0,
      confirmedAttendees: 0,
      checkedIn: 0
    };
    current.invitedMembers += 1;
    if (g.rsvpStatus === "confirmed") {
      current.confirmedAttendees += Math.max(1, g.accompanyingGuests);
    }
    if (g.checkedIn) current.checkedIn += 1;
    familyMap.set(g.familyName, current);
  }

  return {
    kpis: {
      totalGuests,
      invitationsGenerated,
      whatsappMessagesSent,
      messagesDelivered,
      failedMessages,
      rsvpConfirmed,
      rsvpDeclined,
      rsvpMaybe,
      rsvpPending,
      totalExpectedAttendees,
      qrCheckins,
      notCheckedIn: Math.max(0, rsvpConfirmed - qrCheckins)
    },
    categoryDistribution,
    eventAttendance,
    familyStatistics: [...familyMap.values()],
    recentCheckins: checkins.slice(0, 15)
  };
}
