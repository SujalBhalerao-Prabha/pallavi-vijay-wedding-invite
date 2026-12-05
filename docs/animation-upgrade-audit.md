# Pallavi & Vijay Wedding Website — Animation & 3D Upgrade Audit

**Date:** 04 December 2026  
**Sources Audited:**
1. **Source A (Current Project):** `PallaviVijayWedding/src/` (Stage 1 static foundation)
2. **Source B (Previous Design Code):** `references/previous-design-code/pvwedding/`
3. **Source C (New Visual Reference):** `references/reference-video2.mp4.mp4`

**Privacy & Accuracy Guardrail:** Zero photographs anywhere, zero family-member names anywhere, only **Pallavi** and **Vijay**, confirmed date **10 February 2027 (Wednesday)**, and editable placeholders for all unconfirmed dates/timings/venues/guests.

---

## 1. Current Codebase Weaknesses (Source A)

Inspection of `src/App.tsx`, `src/styles/invitation.css`, and all 10 section components in `src/sections/` reveals:
1. **Static Cover Envelope (`CoverEnvelopeSection.tsx`):** Renders a flat `<svg>` with zero `perspective`, zero `preserve-3d`, no wax seal click/tap reaction, no golden botanical ignition glow, no light burst, no 3D flap rotation, and no emerging card depth transition. Temporary `"Stage 1 Static Cover Preview"` pills remain visible.
2. **Flat Single-Tone Background Rhythm:** Almost the entire website shares one light peach linear gradient (`invitation.css`), lacking the dramatic alternation between **deep burgundy velvet/satin scenes** and **warm champagne/ivory invitation & satin scenes** seen in `reference-video2.mp4.mp4`.
3. **Static Scratch Card (`ScratchCardSection.tsx`):** Currently displays an inert gold CSS box instead of an interactive canvas scratch surface supporting mouse + touch pointer gestures, progress tracking, foil tear speckling, particle bursts, and accessible reveal fallback.
4. **Static Countdown (`DateCountdownSection.tsx`):** Shows `--` placeholders instead of a live `requestAnimationFrame`/1-second countdown to `2027-02-10` with animated digit transitions over a deep burgundy satin/velvet backdrop.
5. **No Scroll Choreography or Atmospheric Lighting:** Missing `IntersectionObserver` scroll-triggered reveals, parallax depth layers, rising golden dust motes, metallic gold light sweeps, staggered letter/word reveals, or 3D card tilt interactions.
6. **Static RSVP & Disabled Buttons:** The RSVP wax seal does not respond interactively to open/toggle or show confirmation feedback, and sections lack tactile hover/press states and reduced-motion safeguards.

---

## 2. Existing Animation Implementations (Source A)

- `src/styles/invitation.css` currently only contains `scroll-behavior: smooth;` and a single `.timeline-title` `0.2s ease` color transition.
- There are **zero** keyframe animations, **zero** `IntersectionObserver` or `requestAnimationFrame` hooks, and **zero** CSS 3D transforms in Stage 1.

---

## 3. Previous-Code Features Worth Reusing (Source B)

From `references/previous-design-code/pvwedding/`:
- **`src/components/Dust.tsx` + `.dust` / `.mote` CSS:** Lightweight rising gold motes that skip rendering entirely when `prefers-reduced-motion: reduce` is active.
- **`src/components/GoldenBeam.tsx` + `.beam` CSS:** Subtle vertical warm golden light shaft using pure CSS gradients and blur.
- **`src/hooks/useSceneObserver.ts`:** Single shared `IntersectionObserver` + `MutationObserver` applying `.in` to `[data-anim]` and `[data-scene]` elements once they enter view, avoiding per-component observers.
- **`src/hooks/useScrollProgress.ts` & `src/hooks/useParallax.ts`:** Single `requestAnimationFrame`-throttled scroll handlers mutating `transform: translate3d(...)` and progress bar width directly on DOM refs without React re-renders.
- **`src/hooks/useScratchReveal.ts` & `src/lib/particles.ts` (`createBurstEngine`):** Real HTML5 canvas `destination-out` scratching with torn-foil speckling, pointer capture for touch + mouse, alpha-sampled progress percentage, sparkle trail, 230-particle burst explosion on reveal, celebratory `.sweep`, and clean `destroy()` cleanup.
- **`src/hooks/useCountdown.ts` & `Countdown.tsx` (`Unit`):** Accurate target timestamp diffing with lift-and-settle `.tick` transition on changing digits.
- **`src/lib/utils.ts` (`prefersReducedMotion`, `graphemes`):** Safe reduced-motion detection and grapheme splitting for letter-stagger animations.
- **`src/styles/scenes.css` & `src/styles/events.css`:** `[data-anim]` mask/wipe/zoom/directional choreography, `.gold-line` width sweep, and ceremony atmospheric particles (`.petal`, `.lantern`, `.stage-sweep`, `.bokeh`, `.divine-rays`).

**Excluded from Source B (Privacy & Scope):** All photographic files, `Gallery.tsx`, `Bride.tsx`/`Groom.tsx`/`Blessings.tsx`/`TwoFamilies.tsx` family names, `Loader.tsx` sacred photo, `server/`, and `supabase/` backend/database code.

---

## 4. New Reference Video Observations (`reference-video2.mp4.mp4`)

Frame-by-frame review (00:00–00:21) highlights:
1. **00:00–00:06 (Interactive 3D Envelope & Reveal):**
   - Full-viewport deep burgundy embossed envelope with intricate golden botanical relief and centered pearl-gold wax seal (`P & V`).
   - Tap triggers: seal glow → golden floral illumination along flaps → central radial gold light burst + outward particle scatter → 3D `rotateX` opening of top flap & parting side/bottom flaps with `preserve-3d` layered shadows → inner card rising forward & upward.
2. **00:07–00:10 (Champagne Invitation Card):**
   - Cream/champagne card framed by draped burgundy velvet corners, top chandelier ornament, lush floral corners, couple names (`Pallavi & Vijay`), date (`10 February 2027`), and a centered vector fountain & swan/dove motif (strictly non-photographic).
3. **00:11–00:15 (Welcome Parchment Letter + Non-Photo Decorative Interlude):**
   - Deep burgundy backdrop framing a warm parchment welcome letter with ornate gold filigree border, followed by a decorative burgundy-and-gold swan/crest showcase replacing the video's couple-photo scene.
4. **00:16–00:18 (Deep Burgundy Velvet Countdown):**
   - Flowing layered burgundy silk/velvet waves, glowing candle illustration, floating golden petals, and bold `DDD : HH : MM : SS` countdown typography.
5. **00:18–00:21 (Champagne Satin Venue Reveal):**
   - Lustrous champagne/blush satin wave transition framing the architectural SVG estate illustration, editable venue details, and Google Maps link placeholder.

---

## 5. Proposed Component & Style Upgrades

1. **Preserve Stage 1 Backup:** Copy `src/` to `backup/stage-1-src/` before modifying any source file.
2. **Add `src/hooks/` & `src/lib/`:** Port and refine `utils.ts`, `particles.ts`, `useSceneObserver.ts`, `useScrollProgress.ts`, `useParallax.ts`, `useScratchReveal.ts`, and `useCountdown.ts`.
3. **Add `src/components/Dust.tsx`, `GoldenBeam.tsx`, `ScrollProgressBar.tsx`:** Atmospheric lighting & scroll chrome without layout thrashing.
4. **Rebuild `CoverEnvelopeSection.tsx`:** True CSS 3D `perspective` + `preserve-3d` multi-flap envelope (`top`, `left`, `right`, `bottom`, `pocket`, `card-riser`), interactive wax seal with gold botanical ignition, radial light burst, burst canvas particles, smooth scroll transition to the revealed invitation, plus a replay/open control.
5. **Upgrade `HeroIntroductionSection.tsx` & Add Welcome Parchment Letter + Decorative Swans Interlude:** Chandelier & draped velvet/floral champagne hero card (`Pallavi & Vijay`), parchment welcome letter with animated gold hairline reveals, and pure-SVG swans-and-crest centerpiece.
6. **Upgrade `ScratchCardSection.tsx` & `DateCountdownSection.tsx`:** Interactive `useScratchReveal` canvas scratch card in antique champagne-gold/burgundy foil with progress bar & reveal button, flowing into a deep burgundy velvet/satin live countdown to `10 February 2027`.
7. **Upgrade `EventTimelineSection.tsx` & `CeremoniesSection.tsx`:** Staggered scroll choreography, gold line draws, and distinct atmospheric effects per ceremony (Mehendi lanterns/foliage, Haldi marigold petals, Sangeet stage light sweep, Wedding divine gold rays & bokeh).
8. **Upgrade `LocationSection.tsx`, `DressCodeSection.tsx`, `PersonalizedInviteSection.tsx`, `RsvpSection.tsx`:** Champagne satin venue section, 3D-tilt dress code medallions with animated gold outlines, polished personalized invitation preview without temporary Stage 1 pills, and interactive burgundy wax-seal RSVP modal/confirmation preview (no backend).
9. **Organized CSS Architecture:** Split styles cleanly into `src/styles/tokens.css`, `animations.css`, `envelope.css`, `scenes.css`, and `invitation.css`, enforcing `prefers-reduced-motion` and touch-friendly 3D on mobile (`390×844`, `375×812`, `430×932`, `768×1024`, `1440×900`).

---

## 6. Performance & Compatibility Considerations

- Animate strictly with GPU-composited `transform`, `opacity`, and `clip-path`.
- Throttle scroll/parallax via `requestAnimationFrame` with direct DOM style updates (zero React state updates per scroll tick).
- Single `IntersectionObserver` across the whole app via `useSceneObserver`.
- Cap dust motes (`20–28`) and burst particles (`<= 230` transient particles that auto-stop rAF when finished).
- Full cleanup of `requestAnimationFrame`, `setTimeout`, `setInterval`, `IntersectionObserver`, `MutationObserver`, and pointer listeners on unmount.
- Respect `prefers-reduced-motion: reduce` everywhere, plus an explicit UI reduced-motion toggle for testing and guest comfort.
