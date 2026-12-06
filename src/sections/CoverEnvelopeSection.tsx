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
import { useI18n } from '../i18n/I18nContext';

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
  phase: EnvelopePhase;
  onTriggerOpen: () => void;
  onReplay: () => void;
  reducedMotion: boolean;
}

/**
 * 6-Scene Royal Indian Wedding Envelope Opening Experience.
 * Uses semantic non-nested interactive triggers, responsive WebP Mandap reveal
 * deferred until tap, and bilingual English / Marathi localization.
 */
export const CoverEnvelopeSection: React.FC<CoverEnvelopeSectionProps> = ({
  couple,
  phase,
  onTriggerOpen,
  onReplay,
  reducedMotion,
}) => {
  const { lang, setLang, t } = useI18n();

  const isSealed = phase === 'sealed';
  const isLit = phase !== 'sealed';
  const isUnfolded =
    phase === 'unfolding' ||
    phase === 'emerging' ||
    phase === 'sunburst' ||
    phase === 'illuminated';
  const isCardVisible =
    phase === 'unfolding' || phase === 'emerging' || phase === 'sunburst';
  const isCardEmerged = phase === 'emerging' || phase === 'sunburst';
  const isDissolving = phase === 'sunburst' || phase === 'illuminated';
  const isMandapRevealed = phase === 'sunburst' || phase === 'illuminated';
  const isFinalMandap = phase === 'illuminated';

  const monogram = t('cover.monogram');

  return (
    <section
      id="invitation-cover"
      className={`cover-stage is-in-view cover-stage--${phase}`}
      aria-label="Wedding Invitation Envelope"
    >
      <div className="cover-velvet-vignette" aria-hidden="true" />
      <div className="cover-leather-grain" aria-hidden="true" />

      {/* Top-right Language Switcher accessible immediately on initial load */}
      {isSealed && (
        <div className="cover-lang-bar" role="group" aria-label={t('lang.label')}>
          <button
            type="button"
            className={`lang-switch-btn${lang === 'en' ? ' is-active' : ''}`}
            onClick={() => setLang('en')}
            aria-pressed={lang === 'en'}
          >
            {t('lang.en')}
          </button>
          <button
            type="button"
            className={`lang-switch-btn${lang === 'mr' ? ' is-active' : ''}`}
            onClick={() => setLang('mr')}
            aria-pressed={lang === 'mr'}
          >
            {t('lang.mr')}
          </button>
        </div>
      )}

      {/* Scene 6: Golden Mandap Wedding Ceremony(1) loaded on envelope activation */}
      <div
        className={`cover-mandap-backdrop${isMandapRevealed ? ' is-revealed' : ''}${isFinalMandap ? ' is-settled' : ''}`}
        aria-hidden="true"
      >
        <GoldenMandapScene
          variant="envelope"
          isRevealed={isFinalMandap}
          shouldLoad={isLit}
        />
      </div>

      {/* Scenes 1-4: Blurred depth-of-field florals, hanging lanterns & golden bells */}
      <RoyalStageDecor phase={phase} />

      {/* Multi-layered Volumetric Sunlight Beams, Rays & Lens Flare */}
      <CinematicSunlight phase={phase} />

      {/* Continuous Falling Rose Petals, Gold Dust, Seal Sparks & Card Dissolve Particles */}
      <EnvelopeAtmosphereCanvas phase={phase} reducedMotion={reducedMotion} />

      <div className="cover-content">
        <p className={`cover-kicker${isLit ? ' is-faded' : ''}`}>
          {t('cover.kicker')}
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
                  <span className="env3d-card-eyebrow">{t('cover.weddingDay')}</span>
                  <span className="env3d-card-names">
                    <span className="env3d-card-name-line">
                      {t('cover.bride')}
                    </span>
                    <span className="env3d-card-amp">&amp;</span>
                    <span className="env3d-card-name-line">
                      {t('cover.groom')}
                    </span>
                  </span>
                  <span className="env3d-card-rule" aria-hidden="true" />
                  <span className="env3d-card-date">{t('cover.date')}</span>
                </div>
              </div>

              <div className="env3d-interior-radiance" aria-hidden="true" />

              {/* Left & Right Side Flaps */}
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

              {/* Hinged 3D Top Triangular Flap */}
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

              <div className="env3d-internal-glow" aria-hidden="true" />

              {/* Single Semantic Wax Seal Button (No Nested Buttons) */}
              <WaxSeal
                monogram={monogram}
                phase={phase}
                onActivate={onTriggerOpen}
                disabled={!isSealed}
                ariaLabel={`${monogram} — ${t('cover.tapPrompt')} (${couple.brideFirstName} & ${couple.groomFirstName})`}
              />
            </div>
          </div>

          <div className="env3d-reflection-plane" aria-hidden="true">
            <div className="env3d-contact-shadow" />
            <div
              className={`env3d-mirror-glow${isLit ? ' is-lit' : ''}${isUnfolded ? ' is-unfolded' : ''}`}
            />
            <div className="env3d-table-sheen" />
          </div>
        </div>

        {isSealed && (
          <div className="cover-actions">
            <div className="cover-sealed-actions">
              <button
                type="button"
                className="cover-prompt-btn"
                onClick={onTriggerOpen}
              >
                <span>{t('cover.tapPrompt')}</span>
                <span className="cover-prompt-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </button>
              <a href="#introduction" className="cover-skip-link">
                {t('cover.skip')}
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
        <p className="mandap-welcome-eyebrow">{t('cover.welcomeEyebrow')}</p>
        <h2 className="mandap-welcome-title">{t('cover.coupleNames')}</h2>
        <p className="mandap-welcome-date">{t('cover.date')}</p>
      </div>

      {isFinalMandap && (
        <div className="cover-mandap-actions">
          <div className="cover-opened-actions is-ready">
            <a
              href="#introduction"
              className="btn-gold-shimmer btn-shimmer-hover"
            >
              {t('cover.enter')}
            </a>
            <button
              type="button"
              className="btn-ghost-burgundy"
              onClick={onReplay}
            >
              {t('cover.replay')}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
