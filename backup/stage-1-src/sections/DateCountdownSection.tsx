import React from 'react';
import { GoldFramedCard } from '../components/GoldFramedCard';
import type { WeddingDateDetails } from '../data/weddingData';

interface DateCountdownSectionProps {
  weddingDate: WeddingDateDetails;
}

/**
 * Section 4: Confirmed wedding date reveal plaque (10 February 2027)
 * and static 4-box countdown visual matching frames 00:16-00:24.
 */
export const DateCountdownSection: React.FC<DateCountdownSectionProps> = ({
  weddingDate,
}) => {
  const countdownItems = [
    { label: 'days', value: weddingDate.countdownPlaceholders.days },
    { label: 'hours', value: weddingDate.countdownPlaceholders.hours },
    { label: 'minutes', value: weddingDate.countdownPlaceholders.minutes },
    { label: 'seconds', value: weddingDate.countdownPlaceholders.seconds },
  ];

  return (
    <section
      id="wedding-date"
      className="invite-section invite-date-section"
      aria-label="Wedding Date and Countdown"
    >
      <GoldFramedCard variant="ivory" className="date-reveal-card">
        <p className="date-reveal__weekday">{weddingDate.weekday}</p>
        <div className="date-reveal__main">
          <span className="date-reveal__month">{weddingDate.month}</span>
          <span className="date-reveal__day">{weddingDate.day}</span>
          <span className="date-reveal__year">{weddingDate.year}</span>
        </div>
        <p className="date-reveal__time-placeholder">{weddingDate.timePlaceholder}</p>
      </GoldFramedCard>

      <div className="countdown-block">
        <p className="prompt-italic-label">{weddingDate.countdownHeading}</p>

        <div className="countdown-grid" role="group" aria-label="Static countdown preview">
          {countdownItems.map((item) => (
            <div key={item.label} className="countdown-tile">
              <span className="countdown-tile__value">{item.value}</span>
              <span className="countdown-tile__label">{item.label}</span>
            </div>
          ))}
        </div>

        <span className="stage-preview-pill">
          Confirmed Date: {weddingDate.formattedDate} • Live timer arrives in Stage 2
        </span>
      </div>
    </section>
  );
};
