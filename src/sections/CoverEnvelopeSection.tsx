import React from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { CinematicSunlight } from '../components/CinematicSunlight';
import {
  EngravedBottomFlapBotanicals,
  EngravedPanelBotanicals,
  EngravedTopFlapBotanicals,
  EngravedTopFlapLining,
} from '../components/EnvelopeBotanicals';
import { EnvelopeAtmosphereCanvas } from '../components/EnvelopeAtmosphereCanvas';
import { GoldenMandapScene } from '../components/MandapEnvironments';
import { RoyalStageDecor } from '../components/RoyalStageDecor';
import { WaxSeal } from '../components/WaxSeal';
import type { CoupleDetails } from '../data/weddingData';

export type EnvelopePhase =
  | 'sealed'
  | 'igniting'
  | 'releasing'
  | 'unfolding'
  | 'emerging'
  | 'sunburst'
  | 'illuminated';

interface CoverEnvelopeSectionProps {
  couple: CoupleDetails;
  weddingDateText: string;
  phase: EnvelopePhase;
  onTriggerOpen: () => void;
  onReplay: () => void;
  reducedMotion: boolean;
}

/**
 * 6-Scene Royal Indian Wedding Envelope Opening Experience:
 * 1. Royal Closed Envelope with gold wax seal, floral embossing, falling petals & reflective floor
 * 2. Golden Seal Activation & realistic break/unlatch
 * 3. Realistic 3D Envelope Opening with backward top-flap rotation & internal golden illumination
 * 4. Champagne Invitation Card Reveal ("PALLAVI & VIJAY") with physical depth & floral borders
 * 5. Volumetric Golden Light Transition, particle-dissolve & camera-sweep rose petals
 * 6. Full uncropped Golden Mandap Wedding Ceremony(1) reveal with ambient sunlight & petals
 */
export const CoverEnvelopeSection: React.FC<CoverEnvelopeSectionProps> = ({
  couple,
  weddingDateText,
  phase,
  onTriggerOpen,
  onReplay,
  reducedMotion,
}) => {
  const isSealed = phase === 'sealed';
  const isLit = phase !== 'sealed';
  const isUnfolded =
    phase === 'unfolding' ||
    phase === 'emerging' ||
    phase === 'sunburst' ||
    phase === 'illuminated';
  const isCardVisible = phase === 'unfolding' || phase === 'emerging' || phase === 'sunburst';
  const isCardEmerged = phase === 'emerging' || phase === 'sunburst';
  const isDissolving = phase === 'sunburst' || phase === 'illuminated';
  const isMandapRevealed = phase === 'sunburst' || phase === 'illuminated';
  const isFinalMandap = phase === 'illuminated';

  const handleEnvelopeKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isSealed) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onTriggerOpen();
    }
  };

  return (
    <section
      id="invitation-cover"
      className={`cover-stage cover-stage--${phase}`}
      aria-label="Wedding Invitation Envelope"
    >
      {/* Royal burgundy studio atmosphere & paper grain */}
      <div className="cover-velvet-vignette" aria-hidden="true" />
      <div className="cover-leather-grain" aria-hidden="true" />

      {/* Scene 6: Exact Golden Mandap Wedding Ceremony(1) revealed at end of Scene 5 */}
      <div
        className={`cover-mandap-backdrop${isMandapRevealed ? ' is-revealed' : ''}${isFinalMandap ? ' is-settled' : ''}`}
        aria-hidden="true"
      >
        <GoldenMandapScene variant="envelope" isRevealed={isFinalMandap} />
      </div>

      {/* Scenes 1-4: Blurred depth-of-field florals, hanging lanterns & golden bells */}
      <RoyalStageDecor phase={phase} />

      {/* Multi-layered Volumetric Sunlight Beams, Rays & Lens Flare */}
      <CinematicSunlight phase={phase} />

      {/* Continuous Falling Rose Petals, Gold Dust, Seal Sparks & Card Dissolve Particles */}
      <EnvelopeAtmosphereCanvas phase={phase} reducedMotion={reducedMotion} />

      <div className="cover-content">
        <p className={`cover-kicker${isLit ? ' is-faded' : ''}`}>
          {couple.coverLabel}
        </p>

        {/* 3D Perspective Royal Landscape Envelope + Reflective Tabletop Surface */}
        <div
          className={[
            'env3d-stage-wrap',
            isDissolving ? 'is-dissolving' : '',
            isFinalMandap ? 'is-gone' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <div
            className={`env3d-scene${isSealed ? ' is-interactive' : ''}`}
            onClick={isSealed ? onTriggerOpen : undefined}
            onKeyDown={handleEnvelopeKeyDown}
            role={isSealed ? 'button' : undefined}
            tabIndex={isSealed ? 0 : undefined}
            aria-label={
              isSealed
                ? `Open ${couple.brideFirstName} and ${couple.groomFirstName}'s wedding invitation envelope`
                : undefined
            }
          >
            <div
              className={[
                'env3d',
                `env3d--${phase}`,
                isLit ? 'is-lit' : '',
                isUnfolded ? 'is-unfolded' : '',
                isCardEmerged ? 'is-card-emerged' : '',
                isDissolving ? 'is-dissolving' : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {/* Back Envelope Body & Warm Champagne-Gold Interior */}
              <div className="env3d-back">
                <div className="env3d-paper-texture" />
                <div className="env3d-leather-sheen" />
                <div className="env3d-lining" />
                <div className="env3d-pocket-shadow" />
              </div>

              {/* Scene 4: Emerging Cream & Champagne Invitation Card with Physical Depth */}
              <div className="env3d-card" aria-hidden={!isCardVisible}>
                <div className="env3d-card-thickness" aria-hidden="true" />
                <div className="env3d-card-glow" aria-hidden="true" />
                <div className="env3d-card-paper-grain" aria-hidden="true" />

                <CornerFloralCluster
                  position="top-left"
                  className="env3d-card-floral env3d-card-floral--tl"
                />
                <CornerFloralCluster
                  position="top-right"
                  className="env3d-card-floral env3d-card-floral--tr"
                />
                <CornerFloralCluster
                  position="bottom-left"
                  className="env3d-card-floral env3d-card-floral--bl"
                />
                <CornerFloralCluster
                  position="bottom-right"
                  className="env3d-card-floral env3d-card-floral--br"
                />

                <div className="env3d-card-border">
                  <span className="env3d-card-crest" aria-hidden="true">
                    &#10022; &bull; &#10022;
                  </span>
                  <span className="env3d-card-eyebrow">{couple.archHeader}</span>
                  <span className="env3d-card-names">
                    <span className="env3d-card-name-line">
                      {couple.brideFirstName}
                    </span>
                    <span className="env3d-card-amp">&amp;</span>
                    <span className="env3d-card-name-line">
                      {couple.groomFirstName}
                    </span>
                  </span>
                  <span className="env3d-card-rule" aria-hidden="true" />
                  <span className="env3d-card-date">{weddingDateText}</span>
                </div>
              </div>

              {/* Warm Golden Illumination Spilling from Inside the Envelope */}
              <div className="env3d-interior-radiance" aria-hidden="true" />

              {/* Left & Right Side Flaps (Flex naturally in 3D when envelope opens) */}
              <div className="env3d-flap-pivot env3d-flap-pivot--left">
                <div className="env3d-flap-face env3d-flap-face--left">
                  <div className="env3d-paper-texture" />
                  <div className="env3d-leather-sheen" />
                  <EngravedPanelBotanicals side="left" lit={isLit} />
                  <div className="env3d-seam-light env3d-seam-light--left" />
                </div>
                <div className="env3d-flap-lining env3d-flap-lining--left" />
              </div>

              <div className="env3d-flap-pivot env3d-flap-pivot--right">
                <div className="env3d-flap-face env3d-flap-face--right">
                  <div className="env3d-paper-texture" />
                  <div className="env3d-leather-sheen" />
                  <EngravedPanelBotanicals side="right" lit={isLit} />
                  <div className="env3d-seam-light env3d-seam-light--right" />
                </div>
                <div className="env3d-flap-lining env3d-flap-lining--right" />
              </div>

              {/* Front V-Cut Pocket with Rich Engraved Golden Florals */}
              <div className="env3d-pocket-front">
                <div className="env3d-pocket-face">
                  <div className="env3d-paper-texture" />
                  <div className="env3d-leather-sheen" />
                  <EngravedBottomFlapBotanicals lit={isLit} />
                </div>
              </div>

              {/* Hinged 3D Top Triangular Flap with Outer Florals & Inner Gold Silk Lining */}
              <div className="env3d-flap-top-pivot">
                <div className="env3d-flap-top-front">
                  <div className="env3d-paper-texture" />
                  <div className="env3d-leather-sheen" />
                  <EngravedTopFlapBotanicals lit={isLit} />
                  <div className="env3d-seam-light env3d-seam-light--top" />
                </div>
                <div className="env3d-flap-top-back">
                  <EngravedTopFlapLining />
                </div>
              </div>

              {/* Warm Internal Golden Seam Glow */}
              <div className="env3d-internal-glow" aria-hidden="true" />

              {/* Center Royal Gold Wax Seal with Pearl Charm */}
              <WaxSeal
                monogram={couple.monogram}
                phase={phase}
                onActivate={onTriggerOpen}
                disabled={!isSealed}
                ariaLabel={`Tap the wax seal to open ${couple.brideFirstName} and ${couple.groomFirstName}'s wedding invitation`}
              />
            </div>
          </div>

          {/* Premium Reflective Surface Beneath the Envelope */}
          <div className="env3d-reflection-plane" aria-hidden="true">
            <div className="env3d-contact-shadow" />
            <div
              className={`env3d-mirror-glow${isLit ? ' is-lit' : ''}${isUnfolded ? ' is-unfolded' : ''}`}
            />
            <div className="env3d-table-sheen" />
          </div>
        </div>

        {/* Prompt when sealed */}
        {isSealed && (
          <div className="cover-actions">
            <div className="cover-sealed-actions">
              <button
                type="button"
                className="cover-prompt-btn"
                onClick={onTriggerOpen}
              >
                <span>{couple.coverTapPrompt}</span>
                <span className="cover-prompt-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </button>
              <a href="#introduction" className="cover-skip-link">
                Skip to invitation
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Scene 6: Floating Welcome Crest & Bottom Actions anchored directly to .cover-stage */}
      <div
        className={`mandap-welcome-overlay${isFinalMandap ? ' is-visible' : ''}`}
        aria-hidden={!isFinalMandap}
      >
        <p className="mandap-welcome-eyebrow">Welcome to the Wedding of</p>
        <h2 className="mandap-welcome-title">
          {couple.brideFirstName} &amp; {couple.groomFirstName}
        </h2>
        <p className="mandap-welcome-date">{weddingDateText}</p>
      </div>

      {isFinalMandap && (
        <div className="cover-mandap-actions">
          <div className="cover-opened-actions is-ready">
            <a
              href="#introduction"
              className="btn-gold-shimmer btn-shimmer-hover"
            >
              Enter Invitation
            </a>
            <button
              type="button"
              className="btn-ghost-burgundy"
              onClick={onReplay}
            >
              Replay Envelope
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
