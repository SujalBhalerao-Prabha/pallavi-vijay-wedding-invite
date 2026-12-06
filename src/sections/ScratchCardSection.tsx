import React, { useEffect, useRef, useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import type { WeddingDateDetails } from '../data/weddingData';
import { useScratchReveal } from '../hooks/useScratchReveal';
import { useI18n } from '../i18n/I18nContext';
import { graphemes } from '../lib/utils';

interface ScratchCardSectionProps {
  weddingDate: WeddingDateDetails;
  reducedMotion: boolean;
}

/**
 * Section 4: Interactive Scratch-to-Reveal Date powered by useScratchReveal
 * with proper ARIA progressbar semantics and EN/Marathi localization.
 */
export const ScratchCardSection: React.FC<ScratchCardSectionProps> = ({
  weddingDate,
  reducedMotion,
}) => {
  const { lang, t } = useI18n();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<HTMLCanvasElement | null>(null);
  const [sweeping, setSweeping] = useState(false);

  const cardLabel = t('scratch.cardTitle');
  const cardHint = t('scratch.cardHint');

  const { percent, done, revealNow, reset } = useScratchReveal({
    stageRef,
    canvasRef,
    burstRef,
    label: cardLabel,
    hint: cardHint,
    threshold: 0.58,
    reducedMotionOverride: reducedMotion,
    onReveal: () => setSweeping(true),
  });

  useEffect(() => {
    if (!sweeping) return;
    const id = window.setTimeout(() => setSweeping(false), 1600);
    return () => window.clearTimeout(id);
  }, [sweeping]);

  const monthText = t('scratch.month');
  const monthLetters = graphemes(monthText, lang);
  const pctRounded = Math.round(percent * 100);

  return (
    <section
      id="scratch-card"
      className="scene-section scene-peach-silk scratch-section"
      data-scene
      aria-label={t('scratch.title')}
    >
      <div className="narrow-col">
        <SectionHeader
          title={t('scratch.title')}
          subtitle={t('scratch.prompt')}
          dividerVariant="gold-crest"
        />

        <div
          className="scratch-stage-luxury"
          ref={stageRef}
          data-anim="zoom"
          data-delay="1"
        >
          <div className={`date-reveal-under${done ? ' is-revealed' : ''}`}>
            <span className="date-glow-ring" aria-hidden="true" />
            <span className="date-aura-burst" aria-hidden="true" />

            <p className="date-under-weekday">{t('scratch.weekday')}</p>
            <div className="date-under-center">
              <span className="date-under-month" aria-label={monthText}>
                {monthLetters.map((ch, idx) => (
                  <span
                    key={`${ch}-${idx}`}
                    style={{ animationDelay: `${0.18 + idx * 0.05}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span className="date-under-day">{t('scratch.day')}</span>
              <span className="date-under-year">{t('scratch.year')}</span>
            </div>
            <p className="date-under-time">
              {weddingDate.ceremonyStartTime24h
                ? `${weddingDate.ceremonyStartTime24h} ${weddingDate.venueTimezoneLabel}`
                : t('letter.timingPending')}
            </p>
          </div>

          <canvas className="scratch-burst-canvas" ref={burstRef} aria-hidden="true" />

          <canvas
            className={`scratch-foil-canvas${done ? ' is-cleared' : ''}`}
            ref={canvasRef}
            role="img"
            aria-label={`${t('scratch.prompt')}: ${t('cover.date')}`}
          />

          <div
            className={`scratch-light-sweep${sweeping ? ' is-sweeping' : ''}`}
            aria-hidden="true"
          >
            <i />
          </div>
        </div>

        <div className="scratch-controls" data-anim data-delay="2">
          <div
            className="scratch-meter"
            role="progressbar"
            aria-label={t('scratch.prompt')}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pctRounded}
          >
            <i style={{ width: `${pctRounded}%` }} />
          </div>
          <span className="scratch-pct-text">{pctRounded}%</span>

          {done ? (
            <button type="button" className="btn-outline-gold" onClick={reset}>
              {t('scratch.againBtn')}
            </button>
          ) : (
            <button type="button" className="btn-outline-gold" onClick={revealNow}>
              {t('scratch.revealBtn')}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
