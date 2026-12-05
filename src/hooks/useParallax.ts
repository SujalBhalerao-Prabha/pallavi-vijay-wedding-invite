import { useEffect } from 'react';
import type React from 'react';
import { prefersReducedMotion } from '../lib/utils';

/**
 * Subtle vertical parallax for layered scene backdrops using rAF + translate3d.
 */
export function useParallax(
  ref: React.RefObject<HTMLElement | null>,
  strength = 0.08,
  enabled = true,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!enabled || prefersReducedMotion()) {
      el.style.transform = 'none';
      return;
    }

    let ticking = false;

    const frame = () => {
      if (prefersReducedMotion()) {
        el.style.transform = 'none';
        ticking = false;
        return;
      }
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      el.style.transform = `translate3d(0, ${offset * strength * 100}px, 0)`;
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
  }, [ref, strength, enabled]);
}
