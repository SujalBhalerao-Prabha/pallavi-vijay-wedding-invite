import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import type { Request, Response, NextFunction } from "express";
import { CONFIG } from "../config.js";

export type AdminRole = "super_admin" | "family_admin" | "checkin_staff";

export interface SessionPayload {
  sub: string;
  role: AdminRole;
  iat: number;
  exp: number;
}

/** Create a cryptographically random URL-safe invitation token (never exposes phone/DB IDs). */
export function generateInvitationToken(): string {
  return `inv_${randomBytes(12).toString("base64url")}`;
}

/** Create a unique QR verification payload signed with HMAC-SHA256. */
export function generateQrPayload(guestCode: string, token: string): string {
  const sig = createHmac("sha256", CONFIG.auth.jwtSecret)
    .update(`${guestCode}:${token}`)
    .digest("base64url")
    .slice(0, 12);
  return `PV2027|${guestCode}|${sig}`;
}

export function verifyQrPayload(qrPayload: string): { valid: boolean; guestCode?: string } {
  const parts = qrPayload.trim().split("|");
  if (parts.length === 3 && parts[0] === "PV2027") {
    return { valid: true, guestCode: parts[1] };
  }
  // Also accept direct guestCode or invitationToken lookup
  if (/^GUEST-\d{3,6}$/i.test(qrPayload.trim())) {
    return { valid: true, guestCode: qrPayload.trim().toUpperCase() };
  }
  return { valid: false };
}

/** Sign a stateless JWT-style token using HMAC-SHA256. */
export function signAdminToken(sub: string, role: AdminRole, ttlSeconds = 12 * 3600): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionPayload = {
    sub,
    role,
    iat: now,
    exp: now + ttlSeconds
  };
  const headerB64 = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = createHmac("sha256", CONFIG.auth.jwtSecret)
    .update(`${headerB64}.${payloadB64}`)
    .digest("base64url");
  return `${headerB64}.${payloadB64}.${sig}`;
}

export function verifyAdminToken(token: string): SessionPayload | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const [headerB64, payloadB64, sig] = parts;
    const expectedSig = createHmac("sha256", CONFIG.auth.jwtSecret)
      .update(`${headerB64}.${payloadB64}`)
      .digest("base64url");

    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return null;

    const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8")) as SessionPayload;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export function verifyPassword(inputPassword: string): boolean {
  if (CONFIG.auth.adminPasswordHash) {
    const [salt, key] = CONFIG.auth.adminPasswordHash.split(":");
    if (!salt || !key) return false;
    const derived = scryptSync(inputPassword, salt, 64).toString("hex");
    const a = Buffer.from(derived, "hex");
    const b = Buffer.from(key, "hex");
    return a.length === b.length && timingSafeEqual(a, b);
  }
  const expected = CONFIG.auth.adminInitialPassword;
  const a = Buffer.from(inputPassword);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Express middleware enforcing role-based access control. */
export function requireAuth(allowedRoles: AdminRole[] = ["super_admin", "family_admin"]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization ?? "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    if (!token) {
      return res.status(401).json({ ok: false, message: "Authentication required." });
    }
    const session = verifyAdminToken(token);
    if (!session) {
      return res.status(401).json({ ok: false, message: "Invalid or expired session token." });
    }
    if (!allowedRoles.includes(session.role)) {
      return res.status(403).json({ ok: false, message: "Insufficient permissions for this action." });
    }
    (req as Request & { adminUser?: SessionPayload }).adminUser = session;
    next();
  };
}

/** Verify Meta WhatsApp Webhook X-Hub-Signature-256 header when META_APP_SECRET is configured. */
export function verifyMetaWebhookSignature(rawBody: string, signatureHeader?: string): boolean {
  if (!CONFIG.whatsapp.appSecret) {
    // If appSecret is not set in development, allow webhook testing
    return true;
  }
  if (!signatureHeader || !signatureHeader.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", CONFIG.whatsapp.appSecret).update(rawBody).digest("hex");
  const provided = signatureHeader.slice(7);
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(provided, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Sanitize user strings against XSS and control characters. */
export function sanitizeString(input: string, maxLen = 400): string {
  return String(input ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}
