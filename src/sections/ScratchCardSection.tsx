import React, { useEffect, useRef, useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import type { WeddingDateDetails } from '../data/weddingData';
import { useScratchReveal } from '../hooks/useScratchReveal';
import { graphemes } from '../lib/utils';

interface ScratchCardSectionProps {
  weddingDate: WeddingDateDetails;
  reducedMotion: boolean;
}

/**
 * Section 4: Interactive Scratch-to-Reveal Date powered by useScratchReveal
 * (canvas destination-out, touch + mouse pointer support, gold sparkle trail,
 * 180-particle burst explosion, celebratory light sweep, and accessible reveal button).
 */
export const ScratchCardSection: React.FC<ScratchCardSectionProps> = ({
  weddingDate,
  reducedMotion,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<HTMLCanvasElement | null>(null);
  const [sweeping, setSweeping] = useState(false);

  const { percent, done, revealNow, reset } = useScratchReveal({
    stageRef,
    canvasRef,
    burstRef,
    label: weddingDate.scratchCardTitle,
    hint: weddingDate.scratchCardSubtitle,
    threshold: 0.6,
    reducedMotionOverride: reducedMotion,
    onReveal: () => setSweeping(true),
  });

  useEffect(() => {
    if (!sweeping) return;
    const id = window.setTimeout(() => setSweeping(false), 1600);
    return () => window.clearTimeout(id);
  }, [sweeping]);

  const monthLetters = graphemes(weddingDate.month, 'en');

  return (
    <section
      id="scratch-card"
      className="scene-section scene-peach-silk scratch-section"
      data-scene
      aria-label="Scratch to Reveal the Wedding Date"
    >
      <div className="narrow-col">
        <SectionHeader
          title="Save the Date"
          subtitle={weddingDate.scratchPrompt}
          dividerVariant="gold-crest"
        />

        <div
          className="scratch-stage-luxury"
          ref={stageRef}
          data-anim="zoom"
          data-delay="1"
        >
          {/* Revealed Confirmed Wedding Date Underneath */}
          <div className={`date-reveal-under${done ? ' is-revealed' : ''}`}>
            <span className="date-glow-ring" aria-hidden="true" />
            <span className="date-aura-burst" aria-hidden="true" />

            <p className="date-under-weekday">{weddingDate.weekday}</p>
            <div className="date-under-center">
              <span className="date-under-month" aria-label={weddingDate.month}>
                {monthLetters.map((ch, idx) => (
                  <span
                    key={`${ch}-${idx}`}
                    style={{ animationDelay: `${0.18 + idx * 0.05}s` }}
                  >
                    {ch}
                  </span>
                ))}
              </span>
              <span className="date-under-day">{weddingDate.day}</span>
              <span className="date-under-year">{weddingDate.year}</span>
            </div>
            <p className="date-under-time">{weddingDate.timePlaceholder}</p>
          </div>

          <canvas className="scratch-burst-canvas" ref={burstRef} aria-hidden="true" />

          <canvas
            className={`scratch-foil-canvas${done ? ' is-cleared' : ''}`}
            ref={canvasRef}
            role="img"
            aria-label="Interactive golden scratch card hiding the wedding date 10 February 2027"
          />

          <div
            className={`scratch-light-sweep${sweeping ? ' is-sweeping' : ''}`}
            aria-hidden="true"
          >
            <i />
          </div>
        </div>

        <div className="scratch-controls" data-anim data-delay="2">
          <div className="scratch-meter" aria-label="Scratch progress">
            <i style={{ width: `${Math.round(percent * 100)}%` }} />
          </div>
          <span className="scratch-pct-text">{Math.round(percent * 100)}%</span>

          {done ? (
            <button type="button" className="btn-outline-gold" onClick={reset}>
              Scratch Again
            </button>
          ) : (
            <button type="button" className="btn-outline-gold" onClick={revealNow}>
              Reveal Date
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
