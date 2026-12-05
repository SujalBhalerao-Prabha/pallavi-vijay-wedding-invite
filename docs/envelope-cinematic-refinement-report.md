# Pallavi & Vijay Wedding Website — Envelope, Floral Embossing & Cinematic Sunlight Report

**Status:** Complete & Verified on `http://localhost:5173/`  
**Scope:** Targeted incremental upgrade of the envelope, embossed SVG floral craftsmanship, 3D opening choreography, wax seal, and multi-layered sunlight burst within the existing `PallaviVijayWedding` project.

---

## 1. Exact Files Modified & Created

### New Reusable Components Created
- `src/components/EnvelopeBotanicals.tsx` — Sculpted multi-petal engraved rose clusters (`EngravedRose`, 13 asymmetric overlapping petals + curled inner spiral), veined serrated leaves (`EngravedLeaf` with midrib & lateral veins), 5-petal blossoms (`EngravedBlossom`), pointed buds (`EngravedBud`), and panel compositions (`EngravedPanelBotanicals` left/right mirrored, `EngravedTopFlapBotanicals`, `EngravedBottomFlapBotanicals`).
- `src/components/WaxSeal.tsx` — Organic-edge champagne-ivory & rose-gold wax seal with beveled highlight/shadow rim, recessed stamp well, dashed laurel inner ring, embossed `P & V` monogram, breathing halo, and activation ripple.
- `src/components/CinematicSunlight.tsx` — Multi-layered sunlight overlay (`sunlight-bloom` circular white-gold glow, `sunlight-rays-svg` 22 broad + narrow counter-rotating SVG rays, `sunlight-beam--1/--2` diagonal volumetric shafts, and anamorphic `sunlight-flare-core` + horizontal/vertical light streaks).

### Existing Files Modified
- `src/assets/FloralDecorations.tsx` — Upgraded `CornerFloralCluster` to sculpted overlapping rose petals, 5-petal cream blossoms, and veined leaves (eliminating concentric-circle petals).
- `src/sections/CoverEnvelopeSection.tsx` — Rebuilt envelope markup around `EnvelopeBotanicals`, `WaxSeal`, `CinematicSunlight`, two-sided flap pivots with champagne-silk inner linings, leather micro-grain texture, directional sheen, seam light overlays, and subtle particle bursts on wax release and sunburst.
- `src/styles/envelope.css` — Added burgundy leather grain/sheen styling, 3D multi-flap hinge geometry (`perspective: 1550px`, `preserve-3d`, `backface-visibility: hidden`), mirror-exact lining `clip-path` geometry, card emergence depth, 5-layer sunlight CSS, and stacking-context fix ensuring unoccluded post-open controls.
- `src/App.tsx` — Updated `EnvelopePhase` timing choreography (`sealed` → `igniting` → `releasing` → `unfolding` → `emerging` → `sunburst` → `illuminated`) without rewriting any unrelated sections.

---

## 2. SVG Floral & Wax Seal Improvements

- **Botanical Roses:** Replaced concentric circles and geometric lines with nested asymmetric petal paths (`petalDark`, `petalMid`, `petalLit`, `goldRim`, `goldBright`), curled inner spiral cores, veined serrated leaves, arching stems, 5-petal blossoms, and rosebuds across all four envelope panels (left, right mirrored, top flap, and bottom flap).
- **Gold Illumination:** On activation (`is-lit`), floral SVG reliefs brighten (`brightness(1.32) drop-shadow(0 0 8px rgba(255, 224, 140, 0.78))`) alongside diagonal V-seam light sweeps.
- **Wax Seal:** Sculpted irregular organic perimeter in warm champagne-ivory and rose-gold tones with specular reflection, recessed stamped center, and raised `P & V` monogram that gently breathes before tap and lifts/dissolves into fine metallic dust on release.

---

## 3. Flap Hinge, Rotation & Sunlight Choreography

| Elapsed Time | Phase | Visual Choreography |
|---|---|---|
| Before tap | `sealed` | Closed embossed burgundy leather envelope, gold V-edges, breathing `P & V` wax seal, subtle rising golden motes. |
| `0.0s – 0.8s` | `igniting` | Wax seal halo expands, diagonal seams glow, engraved floral panels illuminate in antique gold, internal seam light blooms. |
| `0.8s – 1.55s` | `releasing` | Wax seal lifts and dissolves with 44 subtle metallic dust motes; top flap unlatches (`rotateX(34deg)`). |
| `1.55s – 2.65s` | `unfolding` | Top flap rotates back (`rotateX(174deg)`, `z-index: 3`) revealing champagne silk lining; left/right side flaps swing outward (`rotateY(±116deg)`); bottom fold tucks downward/behind (`rotateX(-166deg)`). |
| `2.65s – 3.7s` | `emerging` | Champagne invitation card rises forward in 3D (`translate3d(0, -34px, 72px) scale(1.07)`), revealing staggered typography (`Wedding Day`, `Pallavi & Vijay`, `10 FEBRUARY 2027`). |
| `3.7s – 5.7s` | `sunburst` | Circular white-gold bloom, 22 radiating broad & crisp SVG sun rays, moving diagonal volumetric beams, horizontal/vertical lens flare streaks, and golden illumination over the card & envelope edges. |
| `5.7s+` | `illuminated` | Settles into a continuous warm ambient golden glow with slowly drifting rays and dust motes until the visitor clicks `Enter Invitation` or `Replay Envelope`. |

---

## 4. Browser & Multi-Viewport Verification Results

- **Production Build (`npm run build`):** `tsc -b && vite build` exited with code `0` (63 modules bundled).
- **All 8 Sequence States (`390×844` Mobile):** Verified timed captures across `sealed`, `igniting`, `releasing`, `unfolding`, `emerging`, `sunburst`, peak `sunburst`, and `illuminated`, plus clean `Enter Invitation` scroll to `#introduction`.
- **Occlusion Fix & Re-Verification (`390×844` & `1440×900`):**
  - Initial testing caught the unfolded top flap overlapping `"You're Invited"` and the unfolded bottom flap partially overlapping `"Replay Envelope"`.
  - Fixed by fading `.cover-kicker.is-faded` to `opacity: 0` on unfold, folding `.env3d-flap-pivot--bottom` cleanly behind at `rotateX(-166deg)` (`z-index: 2`), isolating `.env3d-scene` (`z-index: 5`), and placing `.cover-actions` at `z-index: 25` (`margin-top: 54px`).
  - Re-verification confirmed zero occlusion on both `Enter Invitation` and `Replay Envelope`, single-click reset from `illuminated` back to `sealed`, `0` console/page errors, and `0` failed requests.
- **5-Viewport Responsive Overflow Check:** `0` horizontal overflow verified across `390×844`, `375×812`, `430×932`, `768×1024`, and `1440×900`.
- **Privacy & Content Audit (`Select-String`):** Zero `<img>` tags, zero raster image assets/URLs, and zero family-member or invented guest names anywhere in the codebase.

---

## 5. Remaining Notes

- Automated browser verification captured timed PNG frames across all 8 animation states rather than an MP4 video file; the live animation sequence can be experienced directly in the running local preview at `http://localhost:5173/`.
