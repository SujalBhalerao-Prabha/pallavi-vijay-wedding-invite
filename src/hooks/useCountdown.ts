import { useEffect, useState } from 'react';

export interface Remaining {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isPast: boolean;
}

function compute(targetMs: number): Remaining {
  const diff = Math.max(0, targetMs - Date.now());
  const total = Math.floor(diff / 1000);
  return {
    days: String(Math.floor(total / 86400)).padStart(3, '0'),
    hours: String(Math.floor((total % 86400) / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((total % 3600) / 60)).padStart(2, '0'),
    seconds: String(total % 60).padStart(2, '0'),
    isPast: diff === 0,
  };
}

/**
 * Live countdown hook anchored to the wedding venue's timezone (IST UTC+05:30)
 * and supporting an explicit ceremony start time when confirmed.
 */
export function useCountdown(
  isoDate: string,
  ceremonyStartTime24h?: string | null,
  timezoneOffset = '+05:30',
): Remaining {
  const timePart = ceremonyStartTime24h && /^\d{2}:\d{2}(:\d{2})?$/.test(ceremonyStartTime24h)
    ? ceremonyStartTime24h.length === 5
      ? `${ceremonyStartTime24h}:00`
      : ceremonyStartTime24h
    : '00:00:00';

  const targetMs = new Date(`${isoDate}T${timePart}${timezoneOffset}`).getTime();
  const [remaining, setRemaining] = useState<Remaining>(() => compute(targetMs));

  useEffect(() => {
    setRemaining(compute(targetMs));
    let id = 0;

    const start = () => {
      if (id) return;
      id = window.setInterval(() => {
        if (!document.hidden) setRemaining(compute(targetMs));
      }, 1000);
    };

    const onVis = () => {
      if (!document.hidden) {
        setRemaining(compute(targetMs));
      }
    };

    start();
    document.addEventListener('visibilitychange', onVis);

    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [targetMs]);

  return remaining;
}
