import { useEffect } from 'react';

const SELECTOR = '[data-anim], [data-scene]';

/**
 * Shared IntersectionObserver + MutationObserver for the whole invitation.
 * Adds `.in` once an animated element or scene enters the viewport, then unobserves.
 */
export function useSceneObserver(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;

    const seen = new WeakSet<Element>();

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    const scan = () => {
      const vh = window.innerHeight || 800;
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.95) {
          el.classList.add('in');
        } else {
          io.observe(el);
        }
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
