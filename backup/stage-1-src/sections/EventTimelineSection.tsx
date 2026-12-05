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
 * Section 5: Complete wedding event timeline matching frames 00:25-00:33.
 * Gold scroll crest, script heading, vertical gold spine with 8-point star nodes,
 * and left/right balanced ceremony milestones.
 */
export const EventTimelineSection: React.FC<EventTimelineSectionProps> = ({
  ceremonies,
}) => (
  <section
    id="event-timeline"
    className="invite-section invite-timeline-section"
    aria-label="Schedule of Events Timeline"
  >
    <SectionHeader
      title="Schedule of Events"
      subtitle="Celebrations leading to our wedding day"
      dividerVariant="gold-crest"
    />

    <div className="timeline-container">
      <div className="timeline-spine" aria-hidden="true" />

      <ol className="timeline-list">
        {ceremonies.map((ceremony) => (
          <li key={ceremony.id} className="timeline-row">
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

    <div className="timeline-footer-divider">
      <FloralGarlandDivider />
    </div>
  </section>
);
