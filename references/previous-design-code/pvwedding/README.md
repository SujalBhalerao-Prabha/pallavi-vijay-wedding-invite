# Pallavi & Vijay — Ultimate Luxury Digital Wedding Ecosystem

A complete, production-ready royal digital wedding invitation and guest management platform for **Pallavi Babanrao Gadale** and **Vijay Landge** (**10 February 2027**).

> **Strict Architectural Policy**: This platform is an ultra-luxury digital wedding invitation, guest management, WhatsApp campaign, QR check-in, and AI guest assistance ecosystem. It contains **zero payment gateways, no Razorpay integration, and no donation/transaction modules**.

---

## 1. Visual & Functional Highlights

- **Ultra-Luxury Royal Design System**:
  - Palette: Royal Black (`#080706`), Deep Burgundy (`#3A101B`), Champagne Gold (`#D6B875`), Antique Gold (`#B89552`), Ivory (`#F5F0E6`), Warm Cream (`#EAE0CE`).
  - GPU-friendly `IntersectionObserver` + `requestAnimationFrame` scroll choreography, golden light beam (`GoldenBeam.tsx`), rising gold dust (`Dust.tsx`), interactive foil scratch-to-reveal date (`DateReveal.tsx`), and palace-inspired borders.
- **Complete 11-Section Bilingual (English & Marathi) Wedding Website**:
  1. **Cinematic Opening** (`Opening.tsx` & `Loader.tsx`) with sacred blessing visual, language selector (`EN` / `मराठी`), and curtain entrance.
  2. **Hero Section** (`Hero.tsx`) — *PALLAVI & VIJAY · 10 FEBRUARY 2027*.
  3. **Bride & Groom Editorial Profiles** (`Bride.tsx`, `Groom.tsx`, `Together.tsx`).
  4. **Our Story & Convergence** (`TwoFamilies.tsx`, `TwoHearts.tsx`, `NewBeginning.tsx`).
  5. **Family & Elders Blessings** (`Blessings.tsx` — Shamrao, Gayabai, Babanrao, Sahitrabai Gadale & The Landge Family).
  6. **Five Ceremony Scenes** (`EventJourney.tsx` & `EventScene.tsx` — *Haldi, Mehndi, Sangeet, Reception, Vivah Sohala*) with supplied photography, bilingual dress codes, Google Maps links, Google Calendar links, and downloadable `.ICS` files.
  7. **Premium Editorial Gallery** (`Gallery.tsx`) with category filters (*All, Ceremonies, Couple, Family*), Cloudinary optimization, and full-screen swipeable lightbox.
  8. **Animated Wedding Countdown** (`Countdown.tsx`) to `10 February 2027`.
  9. **Wedding Venue** (`Venue.tsx`) with Google Maps navigation and honest TBA state until confirmed.
  10. **Advanced Multi-Event RSVP** (`Rsvp.tsx`) with accompanying guest count, ceremony selection, dietary preferences, couple wishes, and instant QR Entry Pass generation.
  11. **Personal Invitation, QR Pass & Royal PDF Card** (`Invitation.tsx`, `Welcome.tsx`, `Wishes.tsx`, `Share.tsx`, `Final.tsx`).
- **Floating Bilingual AI Wedding Assistant (`AiAssistant.tsx` + `POST /api/ai/chat`)**:
  - Named **Pallavi & Vijay Wedding Assistant** (`पल्लवी आणि विजय विवाह सहाय्यक`).
  - Powered by Google Gemini API (`GEMINI_API_KEY`) + a deterministic verified wedding knowledge base so it never fabricates dates, venues, or unconfirmed details.
- **Mobile QR Code & Digital Guest Check-In Portal (`/checkin`)**:
  - Supports mobile camera QR scanning (`BarcodeDetector` API) and manual Guest ID lookup (`GUEST-1024`), duplicate check-in prevention, ceremony gate selection, and live attendance counters.
- **15-Module Admin Control Panel (`/admin`)**:
  - Displays all 9 KPI Overview Cards (*Total Guests, Invitations Generated, WhatsApp Messages Sent, Messages Delivered, Failed Messages, RSVP Confirmed, RSVP Pending, Total Expected Attendees, QR Check-Ins*) and 15 operational modules supporting 3,000+ guests with CSV import/export.

---

## 2. Project Folder Structure

```text
Wedding_Invitation_Pallavi_Vijay/
├── .env.example                           # Complete environment variable template
├── index.html                             # Entry HTML + SEO/OG + Google Fonts
├── package.json                           # Scripts & dependencies
├── tsconfig.json                          # Strict TypeScript config
├── vite.config.ts                         # Vite build & /api proxy config
├── supabase/
│   └── migrations/
│       └── 001_wedding_ecosystem.sql      # Complete PostgreSQL schema, indexes & RLS policies
├── server/
│   ├── index.ts                           # Express API server with rate limiting & CORS
│   ├── config.ts                          # Backend-only environment config (never exposed to client)
│   ├── lib/
│   │   ├── schemas.ts                     # Zod request validation schemas
│   │   ├── security.ts                    # JWT signing, RBAC middleware, QR HMAC, Meta webhook verifier
│   │   └── store.ts                       # Persistent Guest/RSVP/Campaign/Check-in store + Supabase sync
│   ├── services/
│   │   ├── whatsappService.ts             # Official Meta WhatsApp Cloud API (single + bulk batching)
│   │   ├── emailService.ts                # Resend transactional email service
│   │   ├── aiService.ts                   # Gemini AI Assistant + verified knowledge base
│   │   └── invitationService.ts           # Invitation token & guest service
│   └── routes/
│       ├── auth.ts                        # POST /api/auth/login
│       ├── guests.ts                      # GET/POST/PUT/DELETE /api/guests, CSV import/export
│       ├── invitation.ts                  # GET /api/invitations/:id, POST /api/invitations/generate
│       ├── whatsapp.ts                    # POST /api/whatsapp/send, bulk-send, messages, webhook
│       ├── rsvp.ts                        # GET/POST /api/rsvp
│       ├── checkin.ts                     # POST /api/qr/generate, GET/POST /api/checkin
│       ├── admin.ts                       # GET /api/admin/dashboard, /api/analytics, settings
│       └── ai.ts                          # POST /api/ai/chat
├── src/
│   ├── main.tsx                           # React root
│   ├── App.tsx                            # Main router (Site, /checkin, /admin)
│   ├── components/                        # Opening, Loader, GoldenBeam, Dust, Welcome, AiAssistant, MusicPlayer
│   ├── sections/                          # All 18 narrative & interactive wedding scenes
│   ├── pages/                             # AdminDashboard.tsx (/admin) & CheckinPortal.tsx (/checkin)
│   ├── hooks/                             # useScratchReveal, useSceneObserver, useParallax, useCountdown, etc.
│   ├── lib/                               # api.ts, qr.ts, pdfInvitation.ts, calendar.ts, cloudinary.ts
│   ├── data/                              # wedding.ts, events.ts, family.ts, config.ts
│   ├── i18n/                              # en.json, mr.json, I18nProvider.tsx
│   └── styles/                            # tokens.css, global.css, opening.css, scenes.css, events.css, forms.css, luxury.css
└── scripts/
    └── validate-project.ts                # Automated QA & security verification script
```

---

## 3. Installation & Local Development

### Prerequisites
- **Node.js 18+** (`node -v`)

### Step-by-Step Setup
```bash
# 1. Install dependencies
npm install

# 2. Create your environment file from the template
cp .env.example .env

# 3. Run both the Vite frontend (port 5173) and Express API (port 8787)
npm run dev:all
```

- **Luxury Wedding Website**: `http://localhost:5173/`
- **Personalized Guest Invitation**: `http://localhost:5173/invite/GUEST-1024`
- **Mobile QR Check-In Portal**: `http://localhost:5173/checkin`
- **Admin Control Panel**: `http://localhost:5173/admin`
- **Backend Health Check**: `http://localhost:8787/api/health`

---

## 4. External API Setup Instructions & Activation Checklist

The platform is engineered so that every module works immediately out of the box using local persistence and verified fallbacks, and activates live cloud integrations as soon as you add credentials in `.env`:

| Service | Environment Variables in `.env` | What Is Needed to Activate Live Cloud Mode |
| :--- | :--- | :--- |
| **Meta WhatsApp Cloud API** | `META_WHATSAPP_TOKEN`, `META_PHONE_NUMBER_ID`, `META_WABA_ID`, `META_VERIFY_TOKEN`, `META_APP_SECRET` | Create a Meta Business App at [developers.facebook.com](https://developers.facebook.com/docs/whatsapp/cloud-api/), register a business phone number, and get template `wedding_invitation` approved. Until set, the API honestly reports `not_configured` and offers one-click `wa.me` handoff. |
| **Supabase PostgreSQL** | `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `DATABASE_URL` | Run `supabase/migrations/001_wedding_ecosystem.sql` in the Supabase SQL Editor and add keys to `.env`. Until set, `server/lib/store.ts` automatically persists all data to `server/data/ecosystem-db.json`. |
| **Google Gemini AI API** | `GEMINI_API_KEY`, `AI_MODEL=gemini-2.5-flash` | Add a Gemini API key from Google AI Studio. Until set, `/api/ai/chat` answers accurately in English and Marathi from the deterministic verified wedding knowledge base. |
| **Resend Email API** | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` | Verify your sending domain in [Resend](https://resend.com/docs) and set `RESEND_API_KEY`. |
| **Google Maps Platform** | `GOOGLE_MAPS_API_KEY` + `VENUE` in `src/data/config.ts` | Fill in the finalised venue name, address, and `mapUrl` in `src/data/config.ts` (or via `/admin`). |
| **Cloudinary CDN** | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Upload high-resolution couple/family portraits to Cloudinary or `public/photos/` and set their paths in `src/data/config.ts`. |

---

## 5. Deployment Instructions

1. **Frontend (Vercel / Netlify / Cloudflare Pages)**:
   - Build command: `npm run build`
   - Output directory: `dist`
2. **Backend API (Render / Railway / Fly.io)**:
   - Start command: `npm run start:server`
   - Configure the environment variables from `.env.example` in your hosting dashboard.
3. **Database (Supabase)**:
   - Execute `supabase/migrations/001_wedding_ecosystem.sql` in the Supabase SQL Editor to create all 9 tables, indexes, and Row-Level Security (RLS) policies.
