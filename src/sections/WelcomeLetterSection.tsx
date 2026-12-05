import React from 'react';
import {
  CornerFloralCluster,
  FloralGarlandDivider,
} from '../assets/FloralDecorations';
import { SwansReflectionSvg } from '../assets/WeddingIllustrations';
import type { CoupleDetails, WelcomeLetterDetails } from '../data/weddingData';

interface WelcomeLetterSectionProps {
  letter: WelcomeLetterDetails;
  couple: CoupleDetails;
}

/**
 * Section 3: Parchment welcome letter on deep burgundy velvet framing
 * (reference-video2 frames 00:11-00:13) followed by a non-photographic
 * vector swans & monogram crest (replacing the video's couple photo).
 */
export const WelcomeLetterSection: React.FC<WelcomeLetterSectionProps> = ({
  letter,
  couple,
}) => (
  <section
    id="welcome-letter"
    className="scene-section scene-burgundy-velvet welcome-letter-scene"
    data-scene
    aria-label="Welcome Letter"
  >
    <div className="velvet-silk-waves" aria-hidden="true" />

    <div className="parchment-letter-card" data-anim="mask">
      <CornerFloralCluster position="top-left" className="parchment-floral parchment-floral--tl" />
      <CornerFloralCluster position="bottom-right" className="parchment-floral parchment-floral--br" />

      <div className="parchment-letter-inner">
        <div className="gold-scroll-divider" data-anim data-delay="1" aria-hidden="true">
          <span />
          <i />
          <span />
        </div>

        <h2 className="parchment-script-heading" data-anim data-delay="1">
          {letter.scriptHeading}
        </h2>

        <p className="parchment-copy" data-anim data-delay="2">
          {letter.paragraph1}
        </p>

        <p className="parchment-copy" data-anim data-delay="3">
          {letter.paragraph2}
        </p>

        <div className="gold-line gold-line--centered" data-anim data-delay="3" aria-hidden="true" />

        <p className="parchment-join-script" data-anim data-delay="4">
          {letter.joinUsLabel}
        </p>
        <p className="parchment-date" data-anim data-delay="4">
          {letter.dateLabel.toUpperCase()}
        </p>
        <p className="parchment-time" data-anim data-delay="5">
          {letter.timingPlaceholder}
        </p>
      </div>
    </div>

    {/* Decorative non-photographic Swans & Monogram showcase (replaces photo scene) */}
    <div className="decorative-union-panel" data-anim="zoom" data-delay="2">
      <FloralGarlandDivider />
      <div className="union-crest-frame">
        <SwansReflectionSvg />
        <p className="union-monogram-caption">
          {couple.brideFirstName} &amp; {couple.groomFirstName}
        </p>
      </div>
    </div>
  </section>
);
