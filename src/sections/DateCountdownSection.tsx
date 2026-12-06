import React, { useEffect, useRef, useState } from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { GlowingCandlesSvg } from '../assets/WeddingIllustrations';
import { Dust } from '../components/Dust';
import type { WeddingDateDetails } from '../data/weddingData';
import { useCountdown } from '../hooks/useCountdown';
import { useI18n } from '../i18n/I18nContext';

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
 * Section 5: Deep burgundy velvet live countdown anchored to 10 February 2027
 * in the wedding venue's timezone (IST UTC+05:30), without spamming screen readers
 * every second.
 */
export const DateCountdownSection: React.FC<DateCountdownSectionProps> = ({
  weddingDate,
  reducedMotion,
}) => {
  const { t } = useI18n();
  const remaining = useCountdown(
    weddingDate.isoDate,
    weddingDate.ceremonyStartTime24h,
    weddingDate.venueTimezoneOffset,
  );

  return (
    <section
      id="wedding-date"
      className="scene-section scene-burgundy-velvet countdown-velvet-scene"
      data-scene
      aria-label={t('countdown.heading')}
    >
      <div className="velvet-silk-waves" aria-hidden="true" />
      <div className="velvet-sheen-sweep" aria-hidden="true" />
      <Dust count={20} reducedMotion={reducedMotion} />

      <CornerFloralCluster position="top-right" className="countdown-floral-tr" />

      <div className="countdown-velvet-inner">
        <p className="countdown-eyebrow" data-anim>
          {t('countdown.dateLine')}
        </p>

        <h2 className="countdown-script-heading" data-anim data-delay="1">
          {t('countdown.heading')}
        </h2>

        <div
          className="velvet-cd-row"
          data-anim="zoom"
          data-delay="2"
          role="timer"
          aria-live="off"
          aria-label={`${remaining.days} ${t('countdown.days')}, ${remaining.hours} ${t('countdown.hours')}, ${remaining.minutes} ${t('countdown.minutes')}`}
        >
          <CountdownUnit value={remaining.days} label={t('countdown.days')} />
          <span className="velvet-cd-colon" aria-hidden="true">:</span>
          <CountdownUnit value={remaining.hours} label={t('countdown.hours')} />
          <span className="velvet-cd-colon" aria-hidden="true">:</span>
          <CountdownUnit value={remaining.minutes} label={t('countdown.minutes')} />
          <span className="velvet-cd-colon" aria-hidden="true">:</span>
          <CountdownUnit value={remaining.seconds} label={t('countdown.seconds')} />
        </div>

        <p className="countdown-time-note" data-anim data-delay="3">
          {t('countdown.timezoneNote')}
        </p>
        <p className="countdown-time-subnote" data-anim data-delay="3">
          {weddingDate.ceremonyStartTime24h
            ? `${weddingDate.ceremonyStartTime24h} ${weddingDate.venueTimezoneLabel}`
            : t('countdown.timePendingNote')}
        </p>

        <div className="countdown-candles-corner" data-anim data-delay="3">
          <GlowingCandlesSvg />
        </div>
      </div>

      <div className="satin-wave-transition" aria-hidden="true" />
    </section>
  );
};
