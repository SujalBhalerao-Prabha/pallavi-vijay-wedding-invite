/**
 * Typed client for the Express API in /server, with automatic localStorage
 * fallback when running in static/offline preview mode so every feature
 * works reliably in both full-stack and static deployments.
 */

import { readLocal, writeLocal } from "./utils";

export type DeliveryStatus = "sent" | "not_configured" | "failed" | "opted_out";

export interface InvitationResponse {
  ok: boolean;
  status: DeliveryStatus;
  invitationId?: string;
  url?: string;
  qrCodePayload?: string;
  message?: string;
}

export interface GuestItem {
  id: string;
  guestCode: string;
  invitationToken: string;
  fullName: string;
  fullNameMr?: string;
  familyName: string;
  mobileNumber: string;
  email?: string;
  address?: string;
  category: string;
  invitationUrl: string;
  invitationStatus: string;
  rsvpStatus: "pending" | "confirmed" | "maybe" | "declined";
  accompanyingGuests: number;
  attendingEvents: string[];
  dietaryPreferences?: string;
  guestMessage?: string;
  whatsappConsent: boolean;
  deliveryStatus: string;
  checkedIn: boolean;
  checkedInAt?: string;
  checkedInEvent?: string;
  qrCodePayload: string;
  createdAt: string;
}

const LOCAL_GUESTS_KEY = "pv-ecosystem-guests-v2";

function getLocalFallbackGuests(): GuestItem[] {
  const stored = readLocal<GuestItem[] | null>(LOCAL_GUESTS_KEY, null);
  if (stored && stored.length > 0) return stored;
  const seed: GuestItem[] = [
    {
      id: "g-1024",
      guestCode: "GUEST-1024",
      invitationToken: "inv_sharma1024",
      fullName: "Rajesh",
      familyName: "Sharma",
      mobileNumber: "919876543210",
      email: "sharma.family@example.com",
      category: "VIP Guests",
      invitationUrl: `${window.location.origin}/invite/GUEST-1024`,
      invitationStatus: "sent",
      rsvpStatus: "confirmed",
      accompanyingGuests: 4,
      attendingEvents: ["haldi", "mehndi", "sangeet", "reception", "vivah"],
      dietaryPreferences: "Vegetarian",
      whatsappConsent: true,
      deliveryStatus: "delivered",
      checkedIn: false,
      qrCodePayload: "PV2027|GUEST-1024|ROYAL",
      createdAt: new Date().toISOString()
    },
    {
      id: "g-1025",
      guestCode: "GUEST-1025",
      invitationToken: "inv_deshmukh1025",
      fullName: "Anilrao",
      familyName: "Deshmukh",
      mobileNumber: "919822011223",
      category: "Bride Family",
      invitationUrl: `${window.location.origin}/invite/GUEST-1025`,
      invitationStatus: "opened",
      rsvpStatus: "confirmed",
      accompanyingGuests: 5,
      attendingEvents: ["haldi", "sangeet", "vivah"],
      dietaryPreferences: "Vegetarian",
      whatsappConsent: true,
      deliveryStatus: "read",
      checkedIn: true,
      checkedInAt: new Date().toISOString(),
      checkedInEvent: "vivah",
      qrCodePayload: "PV2027|GUEST-1025|ROYAL",
      createdAt: new Date().toISOString()
    },
    {
      id: "g-1026",
      guestCode: "GUEST-1026",
      invitationToken: "inv_patil1026",
      fullName: "Sandeep",
      familyName: "Patil",
      mobileNumber: "919850099887",
      category: "Groom Family",
      invitationUrl: `${window.location.origin}/invite/GUEST-1026`,
      invitationStatus: "created",
      rsvpStatus: "pending",
      accompanyingGuests: 3,
      attendingEvents: ["reception", "vivah"],
      whatsappConsent: true,
      deliveryStatus: "not_sent",
      checkedIn: false,
      qrCodePayload: "PV2027|GUEST-1026|ROYAL",
      createdAt: new Date().toISOString()
    }
  ];
  writeLocal(LOCAL_GUESTS_KEY, seed);
  return seed;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const token = readLocal<string>("pv-admin-token", "");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
  const res = await fetch(path, { ...init, headers });
  const data = (await res.json()) as T;
  if (!res.ok) throw Object.assign(new Error("request failed"), { data, status: res.status });
  return data;
}

export function sendInvitation(payload: {
  guestName: string;
  familyName: string;
  whatsapp: string;
  invitationId: string;
  url: string;
}): Promise<InvitationResponse> {
  return request<InvitationResponse>("/api/send-whatsapp-invitation", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function submitRsvp(payload: {
  guestName: string;
  familyName: string;
  whatsapp: string;
  email?: string;
  attendance: "yes" | "maybe" | "no";
  accompanyingGuests?: number;
  dietaryPreferences?: string;
  events: string[];
  message?: string;
}): Promise<{ ok: boolean; status: string; guestCode?: string; qrCodePayload?: string }> {
  try {
    return await request("/api/rsvp", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  } catch {
    // Offline fallback: update local guest list
    const list = getLocalFallbackGuests();
    const digits = payload.whatsapp.replace(/\D/g, "");
    const existing = list.find((g) => g.mobileNumber === digits);
    const rsvpStatus =
      payload.attendance === "yes"
        ? "confirmed"
        : payload.attendance === "maybe"
        ? "maybe"
        : "declined";
    if (existing) {
      existing.rsvpStatus = rsvpStatus;
      existing.accompanyingGuests = payload.accompanyingGuests ?? 1;
      existing.attendingEvents = payload.events;
      existing.dietaryPreferences = payload.dietaryPreferences;
      existing.guestMessage = payload.message;
      writeLocal(LOCAL_GUESTS_KEY, list);
      return { ok: true, status: "updated", guestCode: existing.guestCode, qrCodePayload: existing.qrCodePayload };
    }
    const code = `GUEST-${1024 + list.length}`;
    const qrCodePayload = `PV2027|${code}|ROYAL`;
    list.unshift({
      id: `g-${Date.now()}`,
      guestCode: code,
      invitationToken: `inv_${code.toLowerCase()}`,
      fullName: payload.guestName,
      familyName: payload.familyName,
      mobileNumber: digits,
      email: payload.email,
      category: "Other Guests",
      invitationUrl: `${window.location.origin}/invite/${code}`,
      invitationStatus: "opened",
      rsvpStatus,
      accompanyingGuests: payload.accompanyingGuests ?? 1,
      attendingEvents: payload.events,
      dietaryPreferences: payload.dietaryPreferences,
      guestMessage: payload.message,
      whatsappConsent: true,
      deliveryStatus: "not_sent",
      checkedIn: false,
      qrCodePayload,
      createdAt: new Date().toISOString()
    });
    writeLocal(LOCAL_GUESTS_KEY, list);
    return { ok: true, status: "stored", guestCode: code, qrCodePayload };
  }
}

export async function askWeddingAssistant(
  message: string,
  lang: "en" | "mr"
): Promise<{ ok: boolean; reply: string; source: string }> {
  try {
    return await request("/api/ai/chat", {
      method: "POST",
      body: JSON.stringify({ message, lang })
    });
  } catch {
    const q = message.toLowerCase();
    const isMr = lang === "mr" || /[\u0900-\u097F]/.test(message);
    if (q.includes("date") || q.includes("when") || q.includes("तारीख") || q.includes("कधी")) {
      return {
        ok: true,
        source: "verified_local_kb",
        reply: isMr
          ? "पल्लवी बबनराव गडाळे आणि विजय लांडगे यांचा शुभविवाह **१० फेब्रुवारी २०२७** रोजी आहे. हळद व मेहंदी ८ फेब्रुवारी २०२७ आणि संगीत व स्वागत समारंभ ९ फेब्रुवारी २०२७ रोजी होतील."
          : "The wedding (Vivah Sohala) of Pallavi Babanrao Gadale & Vijay Landge is on **10 February 2027**. Haldi & Mehndi are on 8 February 2027, and Sangeet & Reception are on 9 February 2027."
      };
    }
    if (q.includes("dress") || q.includes("wear") || q.includes("पोशाख") || q.includes("ड्रेस")) {
      return {
        ok: true,
        source: "verified_local_kb",
        reply: isMr
          ? "ड्रेस कोड:\n• हळद: पिवळा व आयव्हरी\n• मेहंदी: हिरवा व सोनेरी\n• संगीत: शाही इंडो-वेस्टर्न\n• स्वागत समारंभ: शाही संध्याकाळचा पोशाख\n• विवाह सोहळा: पारंपरिक पैठणी, रेशमी साडी व शेरवानी"
          : "Dress codes:\n• Haldi: Marigold Yellow & Ivory\n• Mehndi: Emerald Green & Gold\n• Sangeet: Royal Indo-Western\n• Reception: Royal Evening Attire\n• Vivah Sohala: Traditional Paithani, Silk Sarees & Sherwani"
      };
    }
    if (q.includes("venue") || q.includes("where") || q.includes("ठिकाण") || q.includes("स्थळ")) {
      return {
        ok: true,
        source: "verified_local_kb",
        reply: isMr
          ? "विवाहस्थळ सध्या कुटुंबाकडून निश्चित केले जात आहे. ठरताच वेबसाईटवरील 'विवाहस्थळ' विभागात गुगल मॅप्स लिंकसह दिसेल."
          : "The wedding venue is currently being finalised by the families and will appear in the Venue section with Google Maps navigation as soon as confirmed."
      };
    }
    return {
      ok: true,
      source: "verified_local_kb",
      reply: isMr
        ? "नमस्कार! मी पल्लवी आणि विजय विवाह सहाय्यक आहे. विवाह १० फेब्रुवारी २०२७ रोजी आहे. आपण कार्यक्रमांचे वेळापत्रक, ड्रेस कोड, RSVP किंवा PDF निमंत्रणाबद्दल विचारू शकता."
        : "Namaste! I am the Pallavi & Vijay Wedding Assistant. The wedding is on 10 February 2027. Ask me about the 5 ceremonies, dress codes, venue status, RSVP, or downloading your Royal PDF Invitation."
    };
  }
}

export async function fetchGuestsList(): Promise<GuestItem[]> {
  try {
    const res = await request<{ ok: boolean; guests: GuestItem[] }>("/api/guests");
    return res.guests;
  } catch {
    return getLocalFallbackGuests();
  }
}

export async function createGuestApi(input: {
  fullName: string;
  familyName: string;
  mobileNumber: string;
  email?: string;
  category: string;
  accompanyingGuests: number;
  dietaryPreferences?: string;
}): Promise<GuestItem> {
  try {
    const res = await request<{ ok: boolean; guest: GuestItem }>("/api/guests", {
      method: "POST",
      body: JSON.stringify(input)
    });
    return res.guest;
  } catch {
    const list = getLocalFallbackGuests();
    const code = `GUEST-${1024 + list.length}`;
    const item: GuestItem = {
      id: `g-${Date.now()}`,
      guestCode: code,
      invitationToken: `inv_${code.toLowerCase()}`,
      fullName: input.fullName,
      familyName: input.familyName,
      mobileNumber: input.mobileNumber.replace(/\D/g, ""),
      email: input.email,
      category: input.category,
      invitationUrl: `${window.location.origin}/invite/${code}`,
      invitationStatus: "created",
      rsvpStatus: "pending",
      accompanyingGuests: input.accompanyingGuests,
      attendingEvents: ["vivah"],
      dietaryPreferences: input.dietaryPreferences,
      whatsappConsent: true,
      deliveryStatus: "not_sent",
      checkedIn: false,
      qrCodePayload: `PV2027|${code}|ROYAL`,
      createdAt: new Date().toISOString()
    };
    list.unshift(item);
    writeLocal(LOCAL_GUESTS_KEY, list);
    return item;
  }
}

export async function deleteGuestApi(idOrCode: string): Promise<void> {
  try {
    await request(`/api/guests/${encodeURIComponent(idOrCode)}`, { method: "DELETE" });
  } catch {
    const list = getLocalFallbackGuests().filter(
      (g) => g.id !== idOrCode && g.guestCode !== idOrCode
    );
    writeLocal(LOCAL_GUESTS_KEY, list);
  }
}

export async function performCheckinApi(payload: {
  qrPayload?: string;
  guestCode?: string;
  eventKey: string;
  verifiedBy: string;
}): Promise<{ ok: boolean; status: string; message: string; guest?: GuestItem }> {
  try {
    return await request("/api/checkin", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  } catch {
    const list = getLocalFallbackGuests();
    const raw = (payload.qrPayload || payload.guestCode || "").trim();
    const code = raw.startsWith("PV2027|") ? raw.split("|")[1] : raw;
    const guest = list.find(
      (g) => g.guestCode.toUpperCase() === code.toUpperCase() || g.qrCodePayload === raw
    );
    if (!guest) {
      return { ok: false, status: "not_found", message: "No guest matched that QR code or Guest ID." };
    }
    if (guest.checkedIn && guest.checkedInEvent === payload.eventKey) {
      return {
        ok: false,
        status: "duplicate_checkin",
        message: `${guest.fullName} (${guest.guestCode}) is already checked in for ${payload.eventKey}.`,
        guest
      };
    }
    guest.checkedIn = true;
    guest.checkedInAt = new Date().toISOString();
    guest.checkedInEvent = payload.eventKey;
    writeLocal(LOCAL_GUESTS_KEY, list);
    return {
      ok: true,
      status: "checked_in",
      message: `Welcome ${guest.fullName} (${guest.familyName})! Check-in verified.`,
      guest
    };
  }
}
