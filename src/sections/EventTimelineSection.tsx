import React from 'react';
import {
  FloralGarlandDivider,
  GoldStarNode,
} from '../assets/FloralDecorations';
import { SectionHeader } from '../components/SectionHeader';
import type { CeremonyDetails } from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';

interface EventTimelineSectionProps {
  ceremonies: CeremonyDetails[];
}

/**
 * Schedule of Events vertical gold timeline respecting invited ceremonies and EN/MR i18n.
 */
export const EventTimelineSection: React.FC<EventTimelineSectionProps> = ({
  ceremonies,
}) => {
  const { t } = useI18n();

  return (
    <section
      id="event-timeline"
      className="scene-section scene-peach-silk invite-timeline-section"
      data-scene
      aria-label={t('timeline.title')}
    >
      <div className="narrow-col">
        <div data-anim>
          <SectionHeader
            title={t('timeline.title')}
            subtitle={t('timeline.subtitle')}
            dividerVariant="gold-crest"
          />
        </div>

        <div className="timeline-container">
          <div className="timeline-spine" aria-hidden="true" />

          <ol className="timeline-list">
            {ceremonies.map((ceremony, index) => (
              <li
                key={ceremony.id}
                className="timeline-row"
                data-anim
                data-delay={String(Math.min(index + 1, 5))}
              >
                <div className="timeline-row__left">
                  <span
                    className={
                      ceremony.isDateConfirmed
                        ? 'timeline-date timeline-date--confirmed'
                        : 'timeline-date'
                    }
                  >
                    {ceremony.isDateConfirmed
                      ? t('timeline.confirmedDateShort')
                      : t('timeline.dateTba')}
                  </span>
                  <span className="timeline-time">{t('common.timeTba')}</span>
                </div>

                <div className="timeline-row__node">
                  <GoldStarNode />
                </div>

                <div className="timeline-row__right">
                  <a href={`#ceremony-${ceremony.id}`} className="timeline-title-link">
                    <h3 className="timeline-title">
                      {t(`ceremony.${ceremony.id}.short`)}
                    </h3>
                  </a>
                  <p className="timeline-subtitle">
                    {t(`ceremony.${ceremony.id}.timelineSub`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="timeline-footer-divider" data-anim data-delay="4">
          <FloralGarlandDivider />
        </div>
      </div>
    </section>
  );
};
