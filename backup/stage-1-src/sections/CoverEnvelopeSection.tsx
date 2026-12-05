import React from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { BurgundyEnvelopeSvg } from '../assets/WeddingIllustrations';
import type { CoupleDetails } from '../data/weddingData';

interface CoverEnvelopeSectionProps {
  couple: CoupleDetails;
}

/**
 * Section 1: Static invitation cover matching frames 00:00-00:01.
 * Corner floral clusters, "You're Invited" script, burgundy embossed envelope,
 * gold wax seal with monogram, and "Tap the seal to open" prompt.
 */
export const CoverEnvelopeSection: React.FC<CoverEnvelopeSectionProps> = ({
  couple,
}) => (
  <section
    id="invitation-cover"
    className="invite-section invite-cover"
    aria-label="Wedding Invitation Cover"
  >
    <CornerFloralCluster position="top-left" />
    <CornerFloralCluster position="top-right" className="floral-corner--subtle" />

    <div className="invite-cover__inner">
      <p className="cover-script-heading">{couple.coverLabel}</p>

      <div className="cover-envelope-stage">
        <BurgundyEnvelopeSvg monogram={couple.monogram} />
      </div>

      <p className="cover-tap-prompt">{couple.coverTapPrompt}</p>
      <span className="stage-preview-pill">Stage 1 Static Cover Preview</span>
    </div>

    <CornerFloralCluster position="bottom-left" className="floral-corner--subtle" />
    <CornerFloralCluster position="bottom-right" />
  </section>
);
