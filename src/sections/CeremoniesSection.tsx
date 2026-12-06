import React from 'react';
import { CeremonyCard } from '../components/CeremonyCard';
import { SectionHeader } from '../components/SectionHeader';
import type { CeremonyDetails } from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';

interface CeremoniesSectionProps {
  ceremonies: CeremonyDetails[];
  isFilteredByGuest?: boolean;
  hasMoreCeremonies?: boolean;
  onShowAllCeremonies?: () => void;
}

/**
 * Sections 6-9: Mehendi, Haldi, Sangeet, and Wedding ceremony showcases
 * respecting guest-specific ceremony access when personalized via URL/token.
 */
export const CeremoniesSection: React.FC<CeremoniesSectionProps> = ({
  ceremonies,
  isFilteredByGuest = false,
  hasMoreCeremonies = false,
  onShowAllCeremonies,
}) => {
  const { t } = useI18n();

  return (
    <section
      id="ceremonies"
      className="scene-section scene-peach-silk invite-ceremonies-section"
      data-scene
      aria-label={t('ceremonies.title')}
    >
      <div className="wide-col">
        <div data-anim>
          <SectionHeader
            title={t('ceremonies.title')}
            subtitle={t('ceremonies.subtitle')}
            dividerVariant="none"
          />
        </div>

        {isFilteredByGuest && (
          <div className="guest-filter-banner" role="status">
            <span>{t('ceremonies.restrictedNote')}</span>
            {hasMoreCeremonies && onShowAllCeremonies && (
              <button
                type="button"
                className="btn-outline-gold guest-filter-btn"
                onClick={onShowAllCeremonies}
              >
                {t('ceremonies.showAll')}
              </button>
            )}
          </div>
        )}

        <div className="ceremonies-grid">
          {ceremonies.map((ceremony, idx) => (
            <section
              key={ceremony.id}
              id={`ceremony-${ceremony.id}`}
              className="ceremony-section-item"
              aria-label={t(`ceremony.${ceremony.id}.title`)}
            >
              <CeremonyCard ceremony={ceremony} delayIndex={idx + 1} />
            </section>
          ))}
        </div>
      </div>
    </section>
  );
};
