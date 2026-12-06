import { useEffect } from 'react';

const REVEAL_SELECTOR = '[data-anim], [data-scene]';
const VIEWPORT_SELECTOR = '[data-scene], #invitation-cover';

/**
 * Shared IntersectionObserver + MutationObserver without synchronous layout reflows.
 * - Uses IntersectionObserver callbacks directly (zero forced getBoundingClientRect() on mount).
 * - Tracks `.is-in-view` on scene containers so off-screen CSS animations pause automatically.
 */
export function useSceneObserver(enabled: boolean): void {
  useEffect(() => {
    if (!enabled) return;

    const seenReveal = new WeakSet<Element>();
    const seenViewport = new WeakSet<Element>();
    let scanRaf = 0;

    const revealIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealIo.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    );

    const viewportIo = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle('is-in-view', entry.isIntersecting);
        }
      },
      { rootMargin: '0px', threshold: 0.01 },
    );

    const scan = () => {
      scanRaf = 0;
      document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
        if (seenReveal.has(el)) return;
        seenReveal.add(el);
        revealIo.observe(el);
      });

      document.querySelectorAll(VIEWPORT_SELECTOR).forEach((el) => {
        if (seenViewport.has(el)) return;
        seenViewport.add(el);
        viewportIo.observe(el);
      });
    };

    const scheduleScan = () => {
      if (scanRaf) return;
      scanRaf = requestAnimationFrame(scan);
    };

    const onVisibilityChange = () => {
      document.documentElement.dataset.pageHidden = document.hidden ? 'true' : 'false';
    };

    scan();
    onVisibilityChange();

    const mainEl = document.querySelector('main') || document.body;
    const mo = new MutationObserver(scheduleScan);
    mo.observe(mainEl, { childList: true, subtree: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      if (scanRaf) cancelAnimationFrame(scanRaf);
      mo.disconnect();
      revealIo.disconnect();
      viewportIo.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [enabled]);
}
