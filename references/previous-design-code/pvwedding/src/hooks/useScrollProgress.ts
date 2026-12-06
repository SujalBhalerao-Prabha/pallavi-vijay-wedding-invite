import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/utils";

interface Targets {
  progress: React.RefObject<HTMLDivElement | null>;
  topbar: React.RefObject<HTMLDivElement | null>;
  heroLayer: React.RefObject<HTMLDivElement | null>;
}

/**
 * Scroll-driven chrome, written straight to the DOM inside a rAF frame.
 * Putting these three values in React state would re-render the entire tree
 * on every scroll event, which is the usual cause of stutter here.
 */
export function useScrollProgress({ progress, topbar, heroLayer }: Targets, enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;
    const reduced = prefersReducedMotion();
    let ticking = false;

    const frame = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const y = window.scrollY || 0;

      if (progress.current) {
        progress.current.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
      }
      if (topbar.current) {
        topbar.current.classList.add("show");
        topbar.current.classList.toggle("solid", y > window.innerHeight * 0.55);
      }
      if (heroLayer.current && !reduced && y < window.innerHeight * 1.4) {
        heroLayer.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      }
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
  }, [enabled, progress, topbar, heroLayer]);
}
