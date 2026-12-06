import React, { useEffect, useState } from 'react';
import haldiJpg from '../assets/ceremonies/haldi.jpg';
import haldiSmWebp from '../assets/ceremonies/haldi-sm.webp';
import haldiWebp from '../assets/ceremonies/haldi.webp';
import mandapOpenJpg from '../assets/ceremonies/mandap-open.jpg';
import mandapOpenSmWebp from '../assets/ceremonies/mandap-open-sm.webp';
import mandapOpenWebp from '../assets/ceremonies/mandap-open.webp';
import mehendiJpg from '../assets/ceremonies/mehendi.jpg';
import mehendiSmWebp from '../assets/ceremonies/mehendi-sm.webp';
import mehendiWebp from '../assets/ceremonies/mehendi.webp';
import sangeetJpg from '../assets/ceremonies/sangeet.jpg';
import sangeetSmWebp from '../assets/ceremonies/sangeet-sm.webp';
import sangeetWebp from '../assets/ceremonies/sangeet.webp';
import weddingJpg from '../assets/ceremonies/wedding.jpg';
import weddingSmWebp from '../assets/ceremonies/wedding-sm.webp';
import weddingWebp from '../assets/ceremonies/wedding.webp';
import type { CeremonyTheme } from '../data/weddingData';

function useIsWideViewport(): boolean {
  const [isWide, setIsWide] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => setIsWide(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isWide;
}

/**
 * Full-bleed Golden Mandap Wedding Ceremony environment revealed at Scene 6
 * using responsive WebP (`mandap-open.webp`) + original JPEG fallback.
 * - For `variant="envelope"`, defers image load until `shouldLoad` is true (on envelope tap)
 *   so sealed initial page load downloads zero hidden mandap bytes.
 * - Renders the blurred ambient flank layer only on wide viewports (>= 768px) to avoid
 *   loading/painting a duplicate hero image on mobile.
 */
export const GoldenMandapScene: React.FC<{
  variant?: 'envelope' | 'hero';
  isRevealed?: boolean;
  shouldLoad?: boolean;
}> = ({ variant = 'envelope', isRevealed = false, shouldLoad = true }) => {
  const isWide = useIsWideViewport();

  if (variant === 'envelope' && !shouldLoad) {
    return <div className="mandap-env mandap-env--envelope" aria-hidden="true" />;
  }

  const loadingMode = variant === 'envelope' ? 'eager' : 'lazy';
  const sizesAttr = '(min-width: 768px) 576px, 100vw';

  return (
    <div
      className={`mandap-env mandap-env--${variant}${isRevealed ? ' is-live' : ''}`}
      aria-hidden="true"
    >
      {variant === 'envelope' && isWide && (
        <picture>
          <source
            type="image/webp"
            srcSet={`${mandapOpenSmWebp} 384w, ${mandapOpenWebp} 576w`}
            sizes={sizesAttr}
          />
          <img
            src={mandapOpenJpg}
            alt=""
            width={576}
            height={1024}
            className="mandap-photo-ambient"
            loading="lazy"
            decoding="async"
          />
        </picture>
      )}

      <picture>
        <source
          type="image/webp"
          media="(max-width: 767px)"
          srcSet={mandapOpenSmWebp}
        />
        <source
          type="image/webp"
          media="(min-width: 768px)"
          srcSet={mandapOpenWebp}
        />
        <img
          src={mandapOpenJpg}
          alt={variant === 'envelope' ? 'Golden Mandap Wedding Ceremony' : ''}
          width={576}
          height={1024}
          className="mandap-photo-bg"
          loading={loadingMode}
          decoding="async"
        />
      </picture>

      {variant === 'envelope' ? (
        <>
          <div className="mandap-lantern-shimmers">
            <span className="mandap-shimmer-dot mandap-shimmer-dot--tl" />
            <span className="mandap-shimmer-dot mandap-shimmer-dot--tr" />
            <span className="mandap-shimmer-dot mandap-shimmer-dot--bl" />
            <span className="mandap-shimmer-dot mandap-shimmer-dot--br" />
            <span className="mandap-shimmer-dot mandap-shimmer-dot--top" />
          </div>
          <div className="mandap-canopy-glint" />
          <div className="mandap-bottom-action-scrim" />
        </>
      ) : (
        <>
          <div className="mandap-sky-glow" />
          <div className="mandap-vignette-scrim" />
        </>
      )}
    </div>
  );
};

const CEREMONY_MEDIA: Record<
  CeremonyTheme,
  {
    jpg: string;
    webp: string;
    smWebp: string;
    alt: string;
    objectPos: string;
  }
> = {
  mehendi: {
    jpg: mehendiJpg,
    webp: mehendiWebp,
    smWebp: mehendiSmWebp,
    alt: 'Mehendi ceremony emerald canopy and floral wreath decor',
    objectPos: 'center 38%',
  },
  haldi: {
    jpg: haldiJpg,
    webp: haldiWebp,
    smWebp: haldiSmWebp,
    alt: 'Haldi ceremony sunlit marigold garlands and floral wreath decor',
    objectPos: 'center 38%',
  },
  sangeet: {
    jpg: sangeetJpg,
    webp: sangeetWebp,
    smWebp: sangeetSmWebp,
    alt: 'Sangeet night celebration stage with spotlights and floral arch',
    objectPos: 'center 36%',
  },
  wedding: {
    jpg: weddingJpg,
    webp: weddingWebp,
    smWebp: weddingSmWebp,
    alt: 'Golden Mandap wedding ceremony with floral garlands and sacred fire',
    objectPos: 'center 38%',
  },
};

/**
 * Tailored luxury photo stage for each ceremony card with responsive WebP,
 * explicit dimensions to eliminate CLS, and lazy loading below the fold.
 */
export const CeremonyEnvironmentBackdrop: React.FC<{
  theme: CeremonyTheme;
}> = ({ theme }) => {
  const media = CEREMONY_MEDIA[theme];
  return (
    <div className={`ceremony-scenic-bg ceremony-scenic-bg--${theme}`}>
      <div className="ceremony-photo-frame">
        <picture>
          <source
            type="image/webp"
            media="(max-width: 767px)"
            srcSet={media.smWebp}
          />
          <source
            type="image/webp"
            media="(min-width: 768px)"
            srcSet={media.webp}
          />
          <img
            src={media.jpg}
            alt={media.alt}
            width={576}
            height={1024}
            className="ceremony-photo-img"
            style={{ objectPosition: media.objectPos }}
            loading="lazy"
            decoding="async"
          />
        </picture>
        <div className="ceremony-photo-gold-rim" aria-hidden="true" />
        <div className="ceremony-photo-fade" aria-hidden="true" />
      </div>
    </div>
  );
};
