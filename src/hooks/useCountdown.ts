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
 * Live second-by-second countdown hook targeting the confirmed wedding date.
 */
export function useCountdown(isoDate: string): Remaining {
  const targetMs = new Date(`${isoDate}T00:00:00`).getTime();
  const [remaining, setRemaining] = useState<Remaining>(() => compute(targetMs));

  useEffect(() => {
    setRemaining(compute(targetMs));
    const id = window.setInterval(() => setRemaining(compute(targetMs)), 1000);
    return () => window.clearInterval(id);
  }, [targetMs]);

  return remaining;
}
