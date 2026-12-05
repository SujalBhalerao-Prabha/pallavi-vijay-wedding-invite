import React, { useEffect, useRef, useState } from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { GlowingCandlesSvg } from '../assets/WeddingIllustrations';
import { Dust } from '../components/Dust';
import type { WeddingDateDetails } from '../data/weddingData';
import { useCountdown } from '../hooks/useCountdown';

interface DateCountdownSectionProps {
  weddingDate: WeddingDateDetails;
  reducedMotion: boolean;
}

function CountdownUnit({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const [shown, setShown] = useState(value);
  const [ticking, setTicking] = useState(false);
  const prev = useRef(value);

  useEffect(() => {
    if (value === prev.current) return;
    prev.current = value;
    setTicking(true);
    const id = window.setTimeout(() => {
      setShown(value);
      setTicking(false);
    }, 170);
    return () => window.clearTimeout(id);
  }, [value]);

  return (
    <div className="velvet-cd-unit">
      <span className={`velvet-cd-num${ticking ? ' is-ticking' : ''}`}>
        {shown}
      </span>
      <span className="velvet-cd-lbl">{label}</span>
    </div>
  );
}

/**
 * Section 5: Deep burgundy satin/velvet live countdown to 10 February 2027
 * matching reference-video2 (frames 00:16-00:18), with layered flowing silk,
 * glowing candles, golden motes, and lift-and-settle tabular numbers.
 */
export const DateCountdownSection: React.FC<DateCountdownSectionProps> = ({
  weddingDate,
  reducedMotion,
}) => {
  const remaining = useCountdown(weddingDate.isoDate);

  return (
    <section
      id="wedding-date"
      className="scene-section scene-burgundy-velvet countdown-velvet-scene"
      data-scene
      aria-label="Live Wedding Countdown to 10 February 2027"
    >
      <div className="velvet-silk-waves" aria-hidden="true" />
      <div className="velvet-sheen-sweep" aria-hidden="true" />
      <Dust count={20} reducedMotion={reducedMotion} />

      <CornerFloralCluster position="top-right" className="countdown-floral-tr" />

      <div className="countdown-velvet-inner">
        <p className="countdown-eyebrow" data-anim>
          {weddingDate.weekday} &bull; {weddingDate.formattedDate}
        </p>

        <h2 className="countdown-script-heading" data-anim data-delay="1">
          {weddingDate.countdownHeading}
        </h2>

        <div
          className="velvet-cd-row"
          data-anim="zoom"
          data-delay="2"
          role="timer"
          aria-live="polite"
        >
          <CountdownUnit value={remaining.days} label="Days" />
          <span className="velvet-cd-colon" aria-hidden="true">:</span>
          <CountdownUnit value={remaining.hours} label="Hours" />
          <span className="velvet-cd-colon" aria-hidden="true">:</span>
          <CountdownUnit value={remaining.minutes} label="Minutes" />
          <span className="velvet-cd-colon" aria-hidden="true">:</span>
          <CountdownUnit value={remaining.seconds} label="Seconds" />
        </div>

        <p className="countdown-time-note" data-anim data-delay="3">
          {weddingDate.timePlaceholder}
        </p>

        <div className="countdown-candles-corner" data-anim data-delay="3">
          <GlowingCandlesSvg />
        </div>
      </div>

      {/* Flowing champagne satin wave transition into Venue / Events */}
      <div className="satin-wave-transition" aria-hidden="true" />
    </section>
  );
};
