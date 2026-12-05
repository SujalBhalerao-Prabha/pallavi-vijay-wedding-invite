import { useEffect } from "react";

const SELECTOR = "[data-anim], [data-scene]";

/**
 * One IntersectionObserver for the whole page. Elements marked `data-anim`
 * (individual pieces of copy) or `data-scene` (a full cinematic scene) get
 * the `in` class the first time they enter view, and are then released.
 *
 * A MutationObserver picks up anything React renders later — the gallery,
 * the elders, the invitation letter — without each component wiring its own
 * observer, which is what causes scroll jank on long pages.
 */
export function useSceneObserver(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;

    const seen = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };

    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [enabled]);
}
