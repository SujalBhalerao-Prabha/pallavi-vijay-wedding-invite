import { useMemo } from 'react';
import type React from 'react';
import { prefersReducedMotion } from '../lib/utils';

interface DustProps {
  count?: number;
  className?: string;
  reducedMotion?: boolean;
}

/**
 * Slow-rising golden motes ported from the previous design system.
 * Pure CSS transform/opacity animation; never captures pointer events.
 */
export const Dust: React.FC<DustProps> = ({
  count = 22,
  className = 'dust',
  reducedMotion = false,
}) => {
  const motes = useMemo(() => {
    if (reducedMotion || prefersReducedMotion()) return [];
    return Array.from({ length: count }, (_, i) => {
      const size = 1.4 + ((i * 7) % 10) * 0.22;
      const left = ((i * 37 + 11) % 96) + 2;
      const top = 85 + ((i * 19) % 35);
      const duration = 11 + ((i * 13) % 14);
      const delay = -((i * 17) % 24);
      const dx = (((i * 23) % 80) - 40).toFixed(0);
      return {
        id: i,
        style: {
          left: `${left}%`,
          top: `${top}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          '--dx': `${dx}px`,
        } as React.CSSProperties,
      };
    });
  }, [count, reducedMotion]);

  if (!motes.length) return null;

  return (
    <div className={className} aria-hidden="true">
      {motes.map((m) => (
        <i key={m.id} className="mote" style={m.style} />
      ))}
    </div>
  );
};
