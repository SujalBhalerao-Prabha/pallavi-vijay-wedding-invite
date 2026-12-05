# Pallavi & Vijay Wedding Website — Stage 1 Design Specification

**Reference Inspected:** `references/reference-video.mp4.mp4`  
**Confirmed Details:** Bride: **Pallavi** | Groom: **Vijay** | Wedding Date: **10 February 2027 (Wednesday)**  
**Strict Privacy Rule:** Zero photographs (no couple, family, guest, stock, or AI photos, and no photo placeholders). Zero family-member names anywhere in code, data, metadata, or documentation. All visual artwork is implemented strictly with CSS gradients, ornamental borders, and custom inline SVG illustrations.

---

## 1. Visual Inspection Summary of Reference Video

Frame-by-frame inspection of `references/reference-video.mp4.mp4` (00:00–00:48) establishes the following design system and composition:

1. **00:00–00:01 — Invitation Cover (Envelope Screen):**
   - Soft warm peach-to-blush canvas (`#FADCD5` edges to `#FDF1EA` center) framed by asymmetric corner rose-and-foliage clusters (larger top-left and bottom-right clusters, lighter diagonal counterparts).
   - Cursive script header: `"You're Invited"`.
   - Centered vertical rectangular burgundy envelope (~3:4 aspect ratio) with four triangular flaps, embossed baroque/damask floral texture in deep wine/burgundy (`#520911` to `#8C1624`), and crisp gold trim lines along every fold.
   - Centered circular antique-gold wax seal with organic wax edge, inner ridge, and monogram (`P & V`).
   - Subtle italic serif footer prompt: `"Tap the seal to open"` (static preview in Stage 1).

2. **00:05–00:10 — Hero Arch Card & Swan Illustration:**
   - Revealed inner card styled as an ornate scalloped/arched Mughal-Victorian gold filigree frame over an ivory arch interior (`#FFF9F3`).
   - Inside the arch: `"Wedding Day"` micro-serif header, calligraphic `"Pallavi & Vijay"` display title in deep burgundy, and `"invite you to celebrate their wedding"`.
   - Corner rose clusters at the base of the arch.
   - Below the arch: two symmetrical white vector swans facing each other, forming a heart silhouette with their necks over subtle water ripples, followed by `"Scroll down"`.

3. **00:10–00:12 — Couple Introduction:**
   - Centered floral garland divider (burgundy/blush roses + sage leaves).
   - `"With joyful hearts"`, calligraphic `"Pallavi & Vijay"`, and centered editorial invitation copy.

4. **00:12–00:24 — Golden Scratch Card, Date Reveal & Countdown Visual:**
   - `"Scratch to reveal the date"` label above a rounded horizontal brushed-gold metallic card with ornate corner flourishes (`"Scratch here / to reveal the date"`).
   - Revealed cream/ivory double-gold-bordered date plaque showing `"Wednesday"`, `"February 10 2027"`, and editable timing placeholder (`"Timing to be confirmed"`).
   - `"Counting down to the big day"` above four ivory/gold-bordered stat tiles (`Days`, `Hours`, `Minutes`, `Seconds`), rendered as static Stage 1 preview placeholders (`--` or static sample label) without a live timer.

5. **00:25–00:33 — Schedule of Events Timeline:**
   - Gold scrollwork ornament crest, calligraphic `"Schedule of Events"`, italic subtitle, and a central vertical gold spine with 8-point gold star nodes connecting left-aligned date/time indicators and right-aligned ceremony titles + descriptions.
   - Extended for Pallavi & Vijay to include all four mandatory ceremonies (**Mehendi**, **Haldi**, **Sangeet**, **Wedding**) cleanly, followed by four cohesive dedicated ceremony cards.

6. **00:34–00:39 — Location & Venue Preview:**
   - Floral divider, `"Location"` heading, venue/date/address editable placeholders, a custom SVG vector palace/estate illustration with cypress trees and corner florals, a static SVG vector map preview with a burgundy pin, and `"View Location"` / `"Get Directions"` preview buttons.

7. **00:40–00:42 — Dress Code:**
   - `"Dress Code"` calligraphic heading, italic attire guidance, three circular color swatch medallions, and a custom SVG vector attire silhouette showcase.

8. **00:42–00:48 — RSVP & Closing:**
   - Floral divider, `"Confirm Your Attendance"`, editable `"Kindly reply by [Date to be confirmed]"`, large burgundy `"RSVP"` wax seal button, static `"Kindly Reply"` preview card matching frame 00:44 (Name, Attendance toggle, Guest count, Message, Send RSVP preview), `"Hope to see you there!"`, `"Pallavi & Vijay"`, and bottom corner florals.

---

## 2. Design Tokens

### Color Palette
| Token | Hex | Role |
|---|---|---|
| `--bg-peach-outer` | `#F7D7CE` | Outer warm peach vignette |
| `--bg-peach-mid` | `#FCE6DE` | Primary page canvas |
| `--bg-cream-card` | `#FFF8F2` | Inner invitation cards & arch background |
| `--bg-ivory-soft` | `#FAF0E6` | Secondary card & countdown tile surface |
| `--burgundy-deep` | `#540A12` | Envelope shadows & deep accents |
| `--burgundy-primary` | `#74121D` | Primary headings, seals, primary buttons |
| `--burgundy-rich` | `#8E1B28` | Highlights, rose petals, active borders |
| `--gold-antique` | `#9F7533` | Dark gold engraving & borders |
| `--gold-primary` | `#C79C52` | Filigree frames, timeline spine, icons |
| `--gold-champagne` | `#E4C684` | Foil highlights & wax seal sheen |
| `--haldi-marigold` | `#DDA027` | Haldi ceremony accent (harmonized with gold) |
| `--haldi-soft` | `#FDF3D7` | Haldi subtle tint surface |
| `--mehendi-sage` | `#637556` | Mehendi foliage & botanical accent |
| `--text-ink` | `#4A332F` | Body serif text |
| `--text-muted` | `#7D5F57` | Subtitles, placeholders, labels |

### Typography
- **Calligraphic Script (`--font-script`):** `'Great Vibes', 'Alex Brush', cursive` — used for `"You're Invited"`, `"Pallavi"`, `"Vijay"`, and section headers (`"Schedule of Events"`, `"Location"`, `"Dress Code"`, `"Confirm Your Attendance"`, `"Personalized Invitation"`).
- **Display & Editorial Serif (`--font-serif`):** `'Cormorant Garamond', Georgia, serif` — used for ceremony titles, formal labels, italic prompts, dates, and invitation prose.
- **UI & Micro-label Serif/Sans (`--font-ui`):** `'Cormorant Garamond', 'Lora', serif` (with clean letter-spacing for uppercase metadata and form labels).

### Spacing & Proportions
- Mobile-first invitation column: `max-width: 460px` centered in a luxury framed desktop presentation (`1440×900` displays the invitation scroll cleanly centered with subtle ambient peach/floral framing so card proportions match the reference 9:19.5 vertical invitation silhouette without stretching elements awkwardly).
- Wider multi-card grids (4 ceremony cards) stay single-column on `390×844` mobile, 2-column on `768×1024` tablet / `1440×900` desktop within a balanced `max-width: 920px` section container where appropriate while preserving the vertical invitation core width.
- Consistent card radius (`16px`–`20px` for cards, `999px` pill/arch tops), double gold hairline inner borders (`1px solid rgba(199, 156, 82, 0.45)`).

---

## 3. Section Order & Structure

1. **Invitation Cover (`CoverEnvelopeSection`)** — Static closed burgundy embossed envelope with gold wax seal (`P & V`), corner floral clusters, `"You're Invited"`, `"Tap the seal to open"`.
2. **Hero Arch & Couple Introduction (`HeroIntroductionSection`)** — Ornate gold arch card (`"Wedding Day"`, `"Pallavi & Vijay"`), SVG white swans over water ripples, `"Scroll down"`, floral divider, `"With joyful hearts"` invitation message.
3. **Golden Scratch-Card Visual (`ScratchCardSection`)** — Brushed metallic gold foil card visual (`"Scratch here / to reveal the date"`) in Stage 1 static state.
4. **Wedding Date & Countdown Visual (`DateCountdownSection`)** — Gold-framed ivory date plaque showing confirmed **Wednesday, 10 February 2027** + editable timing placeholder, and static 4-tile countdown preview (`Days / Hours / Minutes / Seconds`).
5. **Complete Wedding Event Timeline (`EventTimelineSection`)** — Reference-matched gold scroll crest, `"Schedule of Events"`, vertical gold timeline with star nodes covering all 4 ceremonies (Mehendi, Haldi, Sangeet, Wedding).
6. **Dedicated Ceremony Sections (`CeremonyCardsSection`)** — Four cohesive luxury cards matching the reference aesthetic:
   - **Mehendi Ceremony** (henna/botanical SVG artwork, description, Date/Time/Venue placeholders)
   - **Haldi Ceremony** (marigold yellow & gold SVG artwork, description, Date/Time/Venue placeholders)
   - **Sangeet Ceremony** (musical/celebration SVG artwork, description, Date/Time/Venue placeholders)
   - **Wedding Ceremony** (royal mandap/arch filigree, **Confirmed Date: 10 February 2027**, Time/Venue placeholders)
7. **Wedding Venue & Location (`LocationSection`)** — `"Location"`, editable venue/address placeholders, confirmed wedding date, custom SVG estate/palace vector illustration, static SVG map card with burgundy pin, `"View Location"` & `"Get Directions"` preview buttons.
8. **Dress Code (`DressCodeSection`)** — `"Dress Code"`, editable attire note, 3 color swatch medallions (`Rose Gold`, `Burgundy`, `Warm Espresso`), custom SVG formal attire silhouette lineup.
9. **Personalized Invitation Preview (`PersonalizedInviteSection`)** — Static Stage 1 preview showing `"Dear [Guest Name],"` + `"With great joy, we invite you to celebrate this special occasion with us."`, editable placeholder guest data, guest-specific ceremony access tags, future unique link & QR pass preview frame, WhatsApp share button preview, and privacy-by-design notes.
10. **RSVP & Closing (`RsvpSection`)** — `"Confirm Your Attendance"`, editable reply-by placeholder, large burgundy `"RSVP"` wax seal, static `"Kindly Reply"` form preview card matching frame 00:44, `"Hope to see you there!"`, `"Pallavi & Vijay"`, closing corner florals.

---

## 4. Personalized Invitation Architecture Plan (For Stage 2+)

- **Data Model (`src/data/weddingData.ts`):**
  - `GuestInvitationRecord`: `guestId`, `inviteToken` (unguessable cryptographically random token, e.g. nanoid/UUID), `greetingName` (editable placeholder `"Guest Name"` in Stage 1), `salutationPrefix`, `personalNote`, `invitedCeremonyIds: CeremonyId[]`, `maxPartySize`, `rsvpStatus`, `qrPassCodePlaceholder`.
- **Routing & Privacy Isolation (Future Stage 2+):**
  - Route pattern: `/invite/:inviteToken`.
  - Backend/Edge function looks up **only** the single invitation document matching `inviteToken`; the full guest list is **never** bundled into client JavaScript, never queried as a collection from the browser, and never cached in public endpoints.
  - Each guest sees only their own `greetingName`, their own `invitedCeremonyIds`, their own RSVP form state, and their own QR pass.
  - WhatsApp sharing builds a pre-filled `https://wa.me/?text=...` message containing only that individual guest's greeting and unique link (host-only share workflow, not exposed to other guests).

---

## 5. Stage 1 Boundaries

In strict compliance with Stage 1 requirements:
- No envelope opening state machine or scratch-canvas erasing interaction.
- No live `setInterval` countdown timer.
- No dynamic URL token routing, backend API, Firestore/DB, WhatsApp sending, functional QR generation, admin panel, or live maps.
- All unconfirmed dates, times, venues, addresses, RSVP deadlines, and guest details remain clean editable placeholders in `src/data/weddingData.ts`.
