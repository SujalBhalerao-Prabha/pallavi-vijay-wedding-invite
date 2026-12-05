import React from 'react';
import type { CeremonyDetails } from '../data/weddingData';
import { CeremonyMotifSvg } from '../assets/WeddingIllustrations';
import { GoldFramedCard } from './GoldFramedCard';

interface CeremonyCardProps {
  ceremony: CeremonyDetails;
}

/**
 * Cohesive luxury event card for Mehendi, Haldi, Sangeet, and Wedding ceremonies.
 * Preserves the exact invitation border, typography, and palette hierarchy.
 */
export const CeremonyCard: React.FC<CeremonyCardProps> = ({ ceremony }) => (
  <GoldFramedCard variant={ceremony.theme} className="ceremony-card">
    <div className="ceremony-card__motif">
      <CeremonyMotifSvg theme={ceremony.theme} />
    </div>

    <span className="ceremony-card__badge">{ceremony.accentNote}</span>
    <h3 className="ceremony-card__title">{ceremony.title}</h3>
    <p className="ceremony-card__description">{ceremony.description}</p>

    <dl className="ceremony-card__details">
      <div className="ceremony-card__row">
        <dt>Date</dt>
        <dd
          className={
            ceremony.isDateConfirmed ? 'ceremony-card__confirmed' : 'ceremony-card__placeholder'
          }
        >
          {ceremony.dateLabel}
        </dd>
      </div>
      <div className="ceremony-card__row">
        <dt>Time</dt>
        <dd className="ceremony-card__placeholder">{ceremony.timeLabel}</dd>
      </div>
      <div className="ceremony-card__row">
        <dt>Venue</dt>
        <dd className="ceremony-card__placeholder">{ceremony.venueLabel}</dd>
      </div>
    </dl>

    <p className="ceremony-card__attire">
      <span>Attire Note:</span> {ceremony.attireHint}
    </p>
  </GoldFramedCard>
);
