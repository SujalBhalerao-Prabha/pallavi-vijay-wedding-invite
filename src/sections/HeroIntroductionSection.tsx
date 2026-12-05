import React, { useRef } from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import {
  ChandelierSvg,
  FountainSwansSvg,
} from '../assets/WeddingIllustrations';
import { Dust } from '../components/Dust';
import { GoldenMandapScene } from '../components/MandapEnvironments';
import type { CoupleDetails } from '../data/weddingData';
import { useParallax } from '../hooks/useParallax';

interface HeroIntroductionSectionProps {
  couple: CoupleDetails;
  weddingDateFormatted: string;
  envelopeOpened: boolean;
  reducedMotion: boolean;
}

/**
 * Section 2: Champagne & cream hero invitation card matching reference-video2
 * (frames 00:07-00:10) with draped burgundy silk corners, sparkling chandelier,
 * gold filigree border, staggered couple names, and vector swans fountain artwork.
 */
export const HeroIntroductionSection: React.FC<HeroIntroductionSectionProps> = ({
  couple,
  weddingDateFormatted,
  envelopeOpened,
  reducedMotion,
}) => {
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  useParallax(parallaxRef, 0.06, !reducedMotion);

  return (
    <section
      id="introduction"
      className={`scene-section scene-mandap-hero${envelopeOpened ? ' is-revealed' : ''}`}
      data-scene
      aria-label="Pallavi and Vijay Main Invitation"
    >
      <div className="hero-mandap-backdrop" ref={parallaxRef} aria-hidden="true">
        <GoldenMandapScene variant="hero" />
      </div>
      <Dust count={22} reducedMotion={reducedMotion} />

      <div className="hero-luxury-card" data-anim="zoom">
        {/* Draped burgundy velvet valance corners */}
        <div className="velvet-drape velvet-drape--left" aria-hidden="true" />
        <div className="velvet-drape velvet-drape--right" aria-hidden="true" />

        <CornerFloralCluster position="top-left" className="hero-card-floral hero-card-floral--tl" />
        <CornerFloralCluster position="top-right" className="hero-card-floral hero-card-floral--tr" />

        <div className="hero-luxury-card__frame">
          <div className="hero-chandelier-wrap" data-anim data-delay="1">
            <ChandelierSvg />
          </div>

          <p className="hero-eyebrow" data-anim data-delay="1">
            {couple.archHeader}
          </p>

          <h1 className="hero-couple-display" data-anim data-delay="2">
            <span className="hero-name-shimmer">{couple.brideFirstName}</span>
            <span className="hero-amp-gold">&amp;</span>
            <span className="hero-name-shimmer">{couple.groomFirstName}</span>
          </h1>

          <div className="gold-line" data-anim data-delay="2" aria-hidden="true" />

          <p className="hero-confirmed-date" data-anim data-delay="3">
            {weddingDateFormatted.toUpperCase()}
          </p>
          <p className="hero-invite-subtitle" data-anim data-delay="3">
            {couple.archSubtitle}
          </p>

          <div className="hero-fountain-stage" data-anim="zoom" data-delay="4">
            <FountainSwansSvg />
          </div>

          <p className="hero-scroll-cue" data-anim data-delay="5">
            <span>Scroll to explore</span>
            <i aria-hidden="true" />
          </p>
        </div>

        <CornerFloralCluster position="bottom-left" className="hero-card-floral hero-card-floral--bl" />
        <CornerFloralCluster position="bottom-right" className="hero-card-floral hero-card-floral--br" />
      </div>
    </section>
  );
};
