import React from 'react';
import haldiImg from '../assets/ceremonies/haldi.jpg';
import mandapOpenImg from '../assets/ceremonies/mandap-open.jpg';
import mehendiImg from '../assets/ceremonies/mehendi.jpg';
import sangeetImg from '../assets/ceremonies/sangeet.jpg';
import weddingImg from '../assets/ceremonies/wedding.jpg';
import type { CeremonyTheme } from '../data/weddingData';

/**
 * Full-bleed Golden Mandap Wedding Ceremony environment revealed at Scene 6
 * using the exact original `mandap-open.jpg` asset without cropping important
 * details or altering its visual appearance. On wide screens, a soft blurred
 * ambient continuation fills side margins seamlessly around the uncropped frame.
 */
export const GoldenMandapScene: React.FC<{
  variant?: 'envelope' | 'hero';
  isRevealed?: boolean;
}> = ({ variant = 'envelope', isRevealed = false }) => (
  <div
    className={`mandap-env mandap-env--${variant}${isRevealed ? ' is-live' : ''}`}
    aria-hidden="true"
  >
    {variant === 'envelope' && (
      <img
        src={mandapOpenImg}
        alt=""
        className="mandap-photo-ambient"
        loading="eager"
        decoding="async"
      />
    )}

    <img
      src={mandapOpenImg}
      alt={
        variant === 'envelope'
          ? 'Golden Mandap Wedding Ceremony'
          : ''
      }
      className="mandap-photo-bg"
      loading="eager"
      decoding="async"
    />

    {variant === 'envelope' ? (
      <>
        {/* Subtle animated light shimmer points over background lanterns & diyas */}
        <div className="mandap-lantern-shimmers">
          <span className="mandap-shimmer-dot mandap-shimmer-dot--tl" />
          <span className="mandap-shimmer-dot mandap-shimmer-dot--tr" />
          <span className="mandap-shimmer-dot mandap-shimmer-dot--bl" />
          <span className="mandap-shimmer-dot mandap-shimmer-dot--br" />
          <span className="mandap-shimmer-dot mandap-shimmer-dot--top" />
        </div>
        {/* Gentle animated canopy bell/garland light sway */}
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

const CEREMONY_MEDIA: Record<
  CeremonyTheme,
  { src: string; alt: string; objectPos: string }
> = {
  mehendi: {
    src: mehendiImg,
    alt: 'Mehendi ceremony emerald canopy and floral wreath decor',
    objectPos: 'center 38%',
  },
  haldi: {
    src: haldiImg,
    alt: 'Haldi ceremony sunlit marigold garlands and floral wreath decor',
    objectPos: 'center 38%',
  },
  sangeet: {
    src: sangeetImg,
    alt: 'Sangeet night celebration stage with spotlights and floral arch',
    objectPos: 'center 36%',
  },
  wedding: {
    src: weddingImg,
    alt: 'Golden Mandap wedding ceremony with floral garlands and sacred fire',
    objectPos: 'center 38%',
  },
};

/**
 * Tailored luxury photo stage for each ceremony card with double gold hairline
 * framing, soft bottom fade into the invitation typography, and ambient lighting.
 */
export const CeremonyEnvironmentBackdrop: React.FC<{
  theme: CeremonyTheme;
}> = ({ theme }) => {
  const media = CEREMONY_MEDIA[theme];
  return (
    <div className={`ceremony-scenic-bg ceremony-scenic-bg--${theme}`}>
      <div className="ceremony-photo-frame">
        <img
          src={media.src}
          alt={media.alt}
          className="ceremony-photo-img"
          style={{ objectPosition: media.objectPos }}
          loading="lazy"
          decoding="async"
        />
        <div className="ceremony-photo-gold-rim" aria-hidden="true" />
        <div className="ceremony-photo-fade" aria-hidden="true" />
      </div>
    </div>
  );
};
