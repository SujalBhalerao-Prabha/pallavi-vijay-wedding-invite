import { useEffect } from 'react';
import type React from 'react';
import { prefersReducedMotion } from '../lib/utils';

interface Targets {
  progress: React.RefObject<HTMLDivElement | null>;
  topbar: React.RefObject<HTMLDivElement | null>;
  heroLayer?: React.RefObject<HTMLDivElement | null>;
}

/**
 * Scroll-driven progress bar & floating header visibility written straight to DOM
 * inside requestAnimationFrame so scroll never triggers React tree re-renders.
 */
export function useScrollProgress(
  { progress, topbar, heroLayer }: Targets,
  enabled: boolean,
): void {
  useEffect(() => {
    if (!enabled) return;
    let ticking = false;

    const frame = () => {
      const reduced = prefersReducedMotion();
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const y = window.scrollY || 0;

      if (progress.current) {
        progress.current.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
      }
      if (topbar.current) {
        topbar.current.classList.toggle('show', y > 160);
        topbar.current.classList.toggle('solid', y > window.innerHeight * 0.6);
      }
      if (heroLayer?.current && !reduced && y < window.innerHeight * 1.4) {
        heroLayer.current.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
      } else if (heroLayer?.current && reduced) {
        heroLayer.current.style.transform = 'none';
      }
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    frame();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [enabled, progress, topbar, heroLayer]);
}
