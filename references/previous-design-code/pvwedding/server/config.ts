import "dotenv/config";
import { randomBytes } from "node:crypto";

/**
 * Every secret is read here and nowhere else, so nothing can leak into the
 * client bundle — Vite only inlines variables prefixed VITE_, and none of
 * these are.
 */

const env = process.env;

const runtimeJwtSecret =
  env.ADMIN_JWT_SECRET && env.ADMIN_JWT_SECRET.length >= 24
    ? env.ADMIN_JWT_SECRET
    : randomBytes(32).toString("hex");

export const CONFIG = {
  port: Number(env.PORT ?? (env.NODE_ENV === "production" ? 3000 : 8787)),
  host: env.HOST ?? "0.0.0.0",
  siteUrl: env.APP_URL ?? env.PUBLIC_SITE_URL ?? "http://localhost:5173",
  nodeEnv: env.NODE_ENV ?? "development",
  familyWhatsapp: env.FAMILY_WHATSAPP_NUMBER ?? "",

  auth: {
    jwtSecret: runtimeJwtSecret,
    adminEmail: env.ADMIN_EMAIL ?? "admin@pallavivijay2027.com",
    adminPasswordHash: env.ADMIN_PASSWORD_HASH ?? "",
    adminInitialPassword: env.ADMIN_INITIAL_PASSWORD ?? "PallaviVijay@2027",
    staffPinCode: env.STAFF_PIN_CODE ?? "2027"
  },

  whatsapp: {
    accessToken: env.META_WHATSAPP_TOKEN || env.WHATSAPP_ACCESS_TOKEN || "",
    phoneNumberId: env.META_PHONE_NUMBER_ID || env.WHATSAPP_PHONE_NUMBER_ID || "",
    businessAccountId: env.META_WABA_ID || env.WHATSAPP_BUSINESS_ACCOUNT_ID || "",
    verifyToken: env.META_VERIFY_TOKEN || "pv_royal_wedding_verify_2027",
    appSecret: env.META_APP_SECRET || "",
    apiVersion: env.WHATSAPP_API_VERSION ?? "v21.0",
    templateName: env.WHATSAPP_TEMPLATE_NAME ?? "wedding_invitation",
    templateLang: env.WHATSAPP_TEMPLATE_LANG ?? "en"
  },

  supabase: {
    databaseUrl: env.DATABASE_URL ?? "",
    url: env.SUPABASE_URL ?? "",
    anonKey: env.SUPABASE_ANON_KEY ?? "",
    serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY ?? ""
  },

  resend: {
    apiKey: env.RESEND_API_KEY ?? "",
    fromEmail: env.RESEND_FROM_EMAIL ?? "invitations@pallavivijay2027.com"
  },

  googleMaps: {
    apiKey: env.GOOGLE_MAPS_API_KEY ?? ""
  },

  cloudinary: {
    cloudName: env.CLOUDINARY_CLOUD_NAME ?? "",
    apiKey: env.CLOUDINARY_API_KEY ?? "",
    apiSecret: env.CLOUDINARY_API_SECRET ?? ""
  },

  ai: {
    apiKey: env.GEMINI_API_KEY || env.AI_API_KEY || "",
    model: env.AI_MODEL ?? "gemini-2.5-flash",
    provider: "gemini"
  },

  monitoring: {
    sentryDsn: env.SENTRY_DSN ?? "",
    posthogKey: env.POSTHOG_PROJECT_API_KEY ?? "",
    posthogHost: env.POSTHOG_HOST ?? "https://app.posthog.com",
    firebaseProjectId: env.FIREBASE_PROJECT_ID ?? ""
  }
};

/** True only when the official Meta WhatsApp Cloud API can actually be called. */
export function whatsappConfigured(): boolean {
  return Boolean(CONFIG.whatsapp.accessToken && CONFIG.whatsapp.phoneNumberId);
}

export function supabaseConfigured(): boolean {
  return Boolean(CONFIG.supabase.url && CONFIG.supabase.serviceRoleKey);
}

export function resendConfigured(): boolean {
  return Boolean(CONFIG.resend.apiKey);
}

export function cloudinaryConfigured(): boolean {
  return Boolean(CONFIG.cloudinary.cloudName);
}

export function aiConfigured(): boolean {
  return Boolean(CONFIG.ai.apiKey);
}

/** Never log or return any token — safe status summary for health and admin overview. */
export function safeConfigSummary() {
  return {
    whatsappConfigured: whatsappConfigured(),
    supabaseConfigured: supabaseConfigured(),
    resendConfigured: resendConfigured(),
    cloudinaryConfigured: cloudinaryConfigured(),
    googleMapsConfigured: Boolean(CONFIG.googleMaps.apiKey),
    aiConfigured: aiConfigured(),
    sentryConfigured: Boolean(CONFIG.monitoring.sentryDsn),
    posthogConfigured: Boolean(CONFIG.monitoring.posthogKey),
    firebaseConfigured: Boolean(CONFIG.monitoring.firebaseProjectId),
    apiVersion: CONFIG.whatsapp.apiVersion,
    templateName: CONFIG.whatsapp.templateName,
    siteUrl: CONFIG.siteUrl
  };
}
