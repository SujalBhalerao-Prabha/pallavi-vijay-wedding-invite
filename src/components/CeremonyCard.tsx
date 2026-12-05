import React from 'react';
import { CeremonyMotifSvg } from '../assets/WeddingIllustrations';
import { CeremonyAtmosphere } from '../components/CeremonyAtmosphere';
import { CeremonyEnvironmentBackdrop } from '../components/MandapEnvironments';
import type { CeremonyDetails } from '../data/weddingData';
import { GoldFramedCard } from './GoldFramedCard';

interface CeremonyCardProps {
  ceremony: CeremonyDetails;
  delayIndex: number;
}

/**
 * Upgraded luxury ceremony card featuring the bespoke scenic environment
 * banner (Mehendi emerald canopy, Haldi marigold courtyard, Sangeet spotlight stage,
 * and Wedding Golden Mandap) paired with per-ceremony ambient particles.
 */
export const CeremonyCard: React.FC<CeremonyCardProps> = ({
  ceremony,
  delayIndex,
}) => (
  <div data-anim="zoom" data-delay={String(Math.min(delayIndex, 4))}>
    <GoldFramedCard variant={ceremony.theme} className="ceremony-card ceremony-card--upgraded">
      <CeremonyAtmosphere theme={ceremony.theme} />

      <div className="ceremony-card__content">
        <CeremonyEnvironmentBackdrop theme={ceremony.theme} />

        <div className="ceremony-card__body">
          <div className="ceremony-card__motif">
            <CeremonyMotifSvg theme={ceremony.theme} />
          </div>

          <span className="ceremony-card__badge">{ceremony.accentNote}</span>
          <h3 className="ceremony-card__title">{ceremony.title}</h3>
          <div className="gold-line gold-line--centered" aria-hidden="true" />
          <p className="ceremony-card__description">{ceremony.description}</p>

          <dl className="ceremony-card__details">
            <div className="ceremony-card__row">
              <dt>Date</dt>
              <dd
                className={
                  ceremony.isDateConfirmed
                    ? 'ceremony-card__confirmed'
                    : 'ceremony-card__placeholder'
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
        </div>
      </div>
    </GoldFramedCard>
  </div>
);
