import { useEffect } from 'react';
import type React from 'react';
import { prefersReducedMotion } from '../lib/utils';

/**
 * Subtle vertical parallax for layered scene backdrops using rAF + translate3d.
 * Skips off-screen elements and cancels pending frames on cleanup.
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

    let rafId = 0;

    const frame = () => {
      rafId = 0;
      if (prefersReducedMotion()) {
        el.style.transform = 'none';
        return;
      }
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > viewport + 120) return;
      const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      el.style.transform = `translate3d(0, ${offset * strength * 100}px, 0)`;
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(frame);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    rafId = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [ref, strength, enabled]);
}
