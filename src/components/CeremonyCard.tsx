import React from 'react';
import { CeremonyMotifSvg } from '../assets/WeddingIllustrations';
import { CeremonyAtmosphere } from '../components/CeremonyAtmosphere';
import { CeremonyEnvironmentBackdrop } from '../components/MandapEnvironments';
import type { CeremonyDetails } from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';
import { GoldFramedCard } from './GoldFramedCard';

interface CeremonyCardProps {
  ceremony: CeremonyDetails;
  delayIndex: number;
}

/**
 * Distinct ceremony card (Mehendi emerald, Haldi marigold, Sangeet stage,
 * Wedding golden mandap) with responsive WebP backdrop and EN/MR localization.
 */
export const CeremonyCard: React.FC<CeremonyCardProps> = ({
  ceremony,
  delayIndex,
}) => {
  const { t } = useI18n();
  const dateDisplay = ceremony.isDateConfirmed
    ? t(`ceremony.${ceremony.id}.date`)
    : t('common.dateTba');

  return (
    <div data-anim="zoom" data-delay={String(Math.min(delayIndex, 4))}>
      <GoldFramedCard variant={ceremony.theme} className="ceremony-card ceremony-card--upgraded">
        <CeremonyAtmosphere theme={ceremony.theme} />

        <div className="ceremony-card__content">
          <CeremonyEnvironmentBackdrop theme={ceremony.theme} />

          <div className="ceremony-card__body">
            <div className="ceremony-card__motif">
              <CeremonyMotifSvg theme={ceremony.theme} />
            </div>

            <span className="ceremony-card__badge">
              {t(`ceremony.${ceremony.id}.badge`)}
            </span>
            <h3 className="ceremony-card__title">
              {t(`ceremony.${ceremony.id}.title`)}
            </h3>
            <div className="gold-line gold-line--centered" aria-hidden="true" />
            <p className="ceremony-card__description">
              {t(`ceremony.${ceremony.id}.desc`)}
            </p>

            <dl className="ceremony-card__details">
              <div className="ceremony-card__row">
                <dt>{t('ceremonies.dateLabel')}</dt>
                <dd
                  className={
                    ceremony.isDateConfirmed
                      ? 'ceremony-card__confirmed'
                      : 'ceremony-card__placeholder'
                  }
                >
                  {dateDisplay}
                </dd>
              </div>
              <div className="ceremony-card__row">
                <dt>{t('ceremonies.timeLabel')}</dt>
                <dd className="ceremony-card__placeholder">{t('common.timeTba')}</dd>
              </div>
              <div className="ceremony-card__row">
                <dt>{t('ceremonies.venueLabel')}</dt>
                <dd className="ceremony-card__placeholder">{t('common.venueTba')}</dd>
              </div>
            </dl>

            <p className="ceremony-card__attire">
              <span>{t('ceremonies.attirePrefix')}</span>{' '}
              {t(`ceremony.${ceremony.id}.attire`)}
            </p>
          </div>
        </div>
      </GoldFramedCard>
    </div>
  );
};
