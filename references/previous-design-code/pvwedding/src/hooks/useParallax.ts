import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Moves an element against the scroll so the photograph behind a scene
 * drifts slower than the copy in front of it — the "camera" feel. Uses one
 * shared rAF loop and transform only, so it never triggers layout.
 */
export function useParallax(
  ref: React.RefObject<HTMLElement | null>,
  strength = 0.12,
  enabled = true
): void {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;
    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const frame = () => {
      const rect = el.getBoundingClientRect();
      const viewport = window.innerHeight;
      // -1 when the scene is below the fold, +1 when it has passed above it
      const offset = (rect.top + rect.height / 2 - viewport / 2) / viewport;
      el.style.transform = `translate3d(0, ${offset * strength * 100}px, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(frame);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    frame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [ref, strength, enabled]);
}
