-- ===========================================================================
-- PALLAVI & VIJAY – ULTIMATE LUXURY DIGITAL WEDDING ECOSYSTEM
-- Supabase / PostgreSQL Complete Database Schema & Migrations
-- Wedding Date: 10 February 2027
-- ===========================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. FAMILIES TABLE (Family grouping for bulk invitations & RSVP tracking)
CREATE TABLE IF NOT EXISTS families (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  family_code VARCHAR(32) UNIQUE NOT NULL,
  family_name VARCHAR(120) NOT NULL,
  family_name_mr VARCHAR(120),
  category VARCHAR(40) NOT NULL DEFAULT 'Relatives',
  primary_phone VARCHAR(20),
  primary_email VARCHAR(160),
  address TEXT,
  city VARCHAR(80),
  vip_tier BOOLEAN NOT NULL DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. GUESTS TABLE (Supports 3,000+ guests with indexed lookups & consent tracking)
CREATE TABLE IF NOT EXISTS guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_code VARCHAR(24) UNIQUE NOT NULL,          -- e.g. GUEST-1024
  invitation_token VARCHAR(64) UNIQUE NOT NULL,    -- Cryptographic random token for public URLs
  full_name VARCHAR(120) NOT NULL,
  full_name_mr VARCHAR(120),
  family_name VARCHAR(120) NOT NULL,
  family_id UUID REFERENCES families(id) ON DELETE SET NULL,
  mobile_number VARCHAR(20) UNIQUE NOT NULL,       -- E.164 digits only (duplicate detection)
  email VARCHAR(160),
  address TEXT,
  category VARCHAR(40) NOT NULL DEFAULT 'Relatives'
    CHECK (category IN (
      'Bride Family',
      'Groom Family',
      'Relatives',
      'Friends',
      'VIP Guests',
      'Special Guests',
      'Other Guests'
    )),
  invitation_url TEXT NOT NULL,
  invitation_status VARCHAR(24) NOT NULL DEFAULT 'created'
    CHECK (invitation_status IN ('pending', 'created', 'sent', 'opened')),
  rsvp_status VARCHAR(24) NOT NULL DEFAULT 'pending'
    CHECK (rsvp_status IN ('pending', 'confirmed', 'maybe', 'declined')),
  accompanying_guests INTEGER NOT NULL DEFAULT 1 CHECK (accompanying_guests >= 0 AND accompanying_guests <= 25),
  attending_events TEXT[] NOT NULL DEFAULT ARRAY['vivah']::TEXT[],
  dietary_preferences VARCHAR(120),
  guest_message TEXT,
  whatsapp_consent BOOLEAN NOT NULL DEFAULT TRUE,
  whatsapp_opted_out_at TIMESTAMPTZ,
  delivery_status VARCHAR(24) NOT NULL DEFAULT 'not_sent'
    CHECK (delivery_status IN ('not_sent', 'queued', 'sent', 'delivered', 'read', 'failed', 'not_configured')),
  last_message_id VARCHAR(120),
  checked_in BOOLEAN NOT NULL DEFAULT FALSE,
  checked_in_at TIMESTAMPTZ,
  checked_in_by VARCHAR(80),
  checked_in_event VARCHAR(40),
  qr_code_payload VARCHAR(128) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guests_category ON guests(category);
CREATE INDEX IF NOT EXISTS idx_guests_rsvp_status ON guests(rsvp_status);
CREATE INDEX IF NOT EXISTS idx_guests_delivery_status ON guests(delivery_status);
CREATE INDEX IF NOT EXISTS idx_guests_family_name ON guests(family_name);
CREATE INDEX IF NOT EXISTS idx_guests_checked_in ON guests(checked_in);
CREATE INDEX IF NOT EXISTS idx_guests_invitation_token ON guests(invitation_token);

-- 3. RSVP SUBMISSIONS & HISTORY TABLE
CREATE TABLE IF NOT EXISTS rsvp_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  guest_code VARCHAR(24),
  full_name VARCHAR(120) NOT NULL,
  family_name VARCHAR(120) NOT NULL,
  mobile_number VARCHAR(20) NOT NULL,
  email VARCHAR(160),
  attendance VARCHAR(16) NOT NULL CHECK (attendance IN ('yes', 'maybe', 'no')),
  accompanying_guests INTEGER NOT NULL DEFAULT 1,
  events TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  dietary_preferences VARCHAR(120),
  message TEXT,
  source VARCHAR(32) NOT NULL DEFAULT 'website',
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. WHATSAPP MESSAGE TEMPLATES TABLE
CREATE TABLE IF NOT EXISTS whatsapp_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  template_name VARCHAR(80) UNIQUE NOT NULL,
  category VARCHAR(40) NOT NULL DEFAULT 'UTILITY',
  language VARCHAR(12) NOT NULL DEFAULT 'en',
  header_type VARCHAR(20) DEFAULT 'NONE',
  body_text TEXT NOT NULL,
  footer_text VARCHAR(120),
  button_url_pattern VARCHAR(255),
  approval_status VARCHAR(24) NOT NULL DEFAULT 'APPROVED',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. WHATSAPP CAMPAIGNS & BULK JOBS TABLE
CREATE TABLE IF NOT EXISTS whatsapp_campaigns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_name VARCHAR(140) NOT NULL,
  template_name VARCHAR(80) NOT NULL,
  language VARCHAR(12) NOT NULL DEFAULT 'en',
  target_category VARCHAR(40),
  target_family VARCHAR(120),
  total_recipients INTEGER NOT NULL DEFAULT 0,
  sent_count INTEGER NOT NULL DEFAULT 0,
  delivered_count INTEGER NOT NULL DEFAULT 0,
  read_count INTEGER NOT NULL DEFAULT 0,
  failed_count INTEGER NOT NULL DEFAULT 0,
  status VARCHAR(24) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'running', 'completed', 'paused', 'failed')),
  created_by VARCHAR(80),
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. WHATSAPP MESSAGE LOGS & DELIVERY TRACKING TABLE
CREATE TABLE IF NOT EXISTS whatsapp_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID REFERENCES whatsapp_campaigns(id) ON DELETE SET NULL,
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  guest_code VARCHAR(24),
  recipient_phone VARCHAR(20) NOT NULL,
  recipient_name VARCHAR(120) NOT NULL,
  template_name VARCHAR(80) NOT NULL,
  message_type VARCHAR(32) NOT NULL DEFAULT 'invitation',
  meta_message_id VARCHAR(128) UNIQUE,
  status VARCHAR(24) NOT NULL DEFAULT 'queued'
    CHECK (status IN ('queued', 'sent', 'delivered', 'read', 'failed', 'not_configured', 'opted_out')),
  error_reason TEXT,
  retry_count INTEGER NOT NULL DEFAULT 0,
  sent_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wa_messages_guest ON whatsapp_messages(guest_id);
CREATE INDEX IF NOT EXISTS idx_wa_messages_meta_id ON whatsapp_messages(meta_message_id);
CREATE INDEX IF NOT EXISTS idx_wa_messages_status ON whatsapp_messages(status);

-- 7. QR CHECK-IN LOGS TABLE
CREATE TABLE IF NOT EXISTS checkin_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_id UUID REFERENCES guests(id) ON DELETE CASCADE,
  guest_code VARCHAR(24) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  family_name VARCHAR(120) NOT NULL,
  category VARCHAR(40) NOT NULL,
  event_key VARCHAR(32) NOT NULL DEFAULT 'vivah',
  attendees_checked_in INTEGER NOT NULL DEFAULT 1,
  verified_by VARCHAR(80) NOT NULL DEFAULT 'Gate Staff',
  verification_method VARCHAR(24) NOT NULL DEFAULT 'qr_scan'
    CHECK (verification_method IN ('qr_scan', 'manual_lookup')),
  checked_in_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(guest_id, event_key)
);

-- 8. WEDDING EVENTS SCHEDULE TABLE
CREATE TABLE IF NOT EXISTS wedding_events (
  event_key VARCHAR(32) PRIMARY KEY,
  title_en VARCHAR(100) NOT NULL,
  title_mr VARCHAR(100) NOT NULL,
  lede_en TEXT NOT NULL,
  lede_mr TEXT NOT NULL,
  event_date VARCHAR(60),
  event_time VARCHAR(60),
  venue_name VARCHAR(160),
  venue_address TEXT,
  map_url TEXT,
  dress_code_en VARCHAR(160),
  dress_code_mr VARCHAR(160),
  sort_order INTEGER NOT NULL DEFAULT 1,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. AUDIT LOGS TABLE (Security & Administrative Traceability)
CREATE TABLE IF NOT EXISTS audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor VARCHAR(80) NOT NULL,
  role VARCHAR(32) NOT NULL,
  action VARCHAR(80) NOT NULL,
  target_type VARCHAR(40),
  target_id VARCHAR(80),
  ip_address VARCHAR(64),
  metadata JSONB DEFAULT '{}'::JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Row Level Security (RLS) Policies
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE rsvp_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE whatsapp_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkin_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE wedding_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Service role has full access; public anonymous users cannot read guest contact details directly
CREATE POLICY "Service role full access on guests"
  ON guests FOR ALL
  USING (auth.role() = 'service_role');

CREATE POLICY "Public read on wedding_events"
  ON wedding_events FOR SELECT
  USING (true);
