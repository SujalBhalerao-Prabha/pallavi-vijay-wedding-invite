import React from 'react';
import {
  FloralGarlandDivider,
  GoldStarNode,
} from '../assets/FloralDecorations';
import { SectionHeader } from '../components/SectionHeader';
import type { CeremonyDetails } from '../data/weddingData';

interface EventTimelineSectionProps {
  ceremonies: CeremonyDetails[];
}

/**
 * Upgraded Schedule of Events vertical gold timeline with scroll-triggered
 * staggered row entrances and shimmering star nodes.
 */
export const EventTimelineSection: React.FC<EventTimelineSectionProps> = ({
  ceremonies,
}) => (
  <section
    id="event-timeline"
    className="scene-section scene-peach-silk invite-timeline-section"
    data-scene
    aria-label="Schedule of Events Timeline"
  >
    <div className="narrow-col">
      <div data-anim>
        <SectionHeader
          title="Schedule of Events"
          subtitle="Celebrations leading to our wedding day"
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
                  {ceremony.isDateConfirmed ? '10 FEB 2027' : 'DATE TBA'}
                </span>
                <span className="timeline-time">{ceremony.timeLabel}</span>
              </div>

              <div className="timeline-row__node">
                <GoldStarNode />
              </div>

              <div className="timeline-row__right">
                <a href={`#ceremony-${ceremony.id}`} className="timeline-title-link">
                  <h3 className="timeline-title">{ceremony.timelineShortTitle}</h3>
                </a>
                <p className="timeline-subtitle">{ceremony.timelineSubtitle}</p>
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
