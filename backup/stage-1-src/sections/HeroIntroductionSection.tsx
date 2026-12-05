import React from 'react';
import {
  CornerFloralCluster,
  FloralGarlandDivider,
} from '../assets/FloralDecorations';
import {
  OrnateGoldArchFrame,
  SwansReflectionSvg,
} from '../assets/WeddingIllustrations';
import type { CoupleDetails } from '../data/weddingData';

interface HeroIntroductionSectionProps {
  couple: CoupleDetails;
}

/**
 * Section 2: Revealed arch card, vector swans over ripples, and
 * "With joyful hearts" Pallavi & Vijay introduction (frames 00:06-00:12).
 */
export const HeroIntroductionSection: React.FC<HeroIntroductionSectionProps> = ({
  couple,
}) => (
  <section
    id="introduction"
    className="invite-section invite-hero-intro"
    aria-label="Pallavi and Vijay Introduction"
  >
    <div className="hero-arch-stage">
      <OrnateGoldArchFrame>
        <p className="arch-eyebrow">{couple.archHeader}</p>
        <h1 className="arch-couple-names">
          <span>{couple.brideFirstName}</span>
          <span className="arch-ampersand">&amp;</span>
          <span>{couple.groomFirstName}</span>
        </h1>
        <p className="arch-subtitle">{couple.archSubtitle}</p>
      </OrnateGoldArchFrame>

      {/* Arch base floral clusters matching frames 00:07-00:08 */}
      <CornerFloralCluster
        position="bottom-left"
        className="arch-base-floral arch-base-floral--left"
      />
      <CornerFloralCluster
        position="bottom-right"
        className="arch-base-floral arch-base-floral--right"
      />
    </div>

    <div className="swans-stage">
      <SwansReflectionSvg />
      <p className="scroll-down-caption">Scroll down</p>
    </div>

    <div className="intro-message-block">
      <FloralGarlandDivider />
      <p className="intro-eyebrow">{couple.introEyebrow}</p>
      <div className="intro-couple-names" aria-hidden="true">
        <span>{couple.brideFirstName}</span>
        <span className="intro-ampersand">&amp;</span>
        <span>{couple.groomFirstName}</span>
      </div>
      <p className="intro-message-copy">{couple.introMessage}</p>
    </div>
  </section>
);
