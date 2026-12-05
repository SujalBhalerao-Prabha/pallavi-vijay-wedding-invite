import React from 'react';
import { GoldFramedCard } from '../components/GoldFramedCard';
import type { WeddingDateDetails } from '../data/weddingData';

interface ScratchCardSectionProps {
  weddingDate: WeddingDateDetails;
}

/**
 * Section 3: Golden scratch-card visual matching frames 00:12-00:13.
 * Static visual preview in Stage 1 (no scratch interaction yet).
 */
export const ScratchCardSection: React.FC<ScratchCardSectionProps> = ({
  weddingDate,
}) => (
  <section
    id="scratch-card"
    className="invite-section invite-scratch-section"
    aria-label="Golden Scratch Card Preview"
  >
    <p className="prompt-italic-label">{weddingDate.scratchPrompt}</p>

    <GoldFramedCard variant="gold-foil" className="scratch-card-plaque">
      <div className="scratch-card-foil-surface">
        <span className="scratch-corner scratch-corner--tl" aria-hidden="true" />
        <span className="scratch-corner scratch-corner--tr" aria-hidden="true" />
        <span className="scratch-corner scratch-corner--bl" aria-hidden="true" />
        <span className="scratch-corner scratch-corner--br" aria-hidden="true" />

        <p className="scratch-card__title">{weddingDate.scratchCardTitle}</p>
        <p className="scratch-card__subtitle">{weddingDate.scratchCardSubtitle}</p>
      </div>
    </GoldFramedCard>
  </section>
);
