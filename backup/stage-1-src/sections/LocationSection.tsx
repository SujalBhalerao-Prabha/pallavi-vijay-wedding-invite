import React from 'react';
import {
  EstatePalaceSvg,
  StaticMapPreviewSvg,
} from '../assets/WeddingIllustrations';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type { VenueDetails } from '../data/weddingData';

interface LocationSectionProps {
  venue: VenueDetails;
}

/**
 * Section 10: Wedding venue & location preview matching frames 00:34-00:39.
 * Vector architectural estate illustration, static map preview card,
 * and non-functional Stage 1 button previews.
 */
export const LocationSection: React.FC<LocationSectionProps> = ({ venue }) => (
  <section
    id="location"
    className="invite-section invite-location-section"
    aria-label="Wedding Venue and Location"
  >
    <SectionHeader title={venue.sectionTitle} dividerVariant="floral" />

    <div className="location-summary">
      <h3 className="location-venue-name">{venue.venueNamePlaceholder}</h3>
      <p className="location-date-time">
        {venue.dateLabel} &bull; {venue.timePlaceholder}
      </p>
      <p className="location-address">{venue.addressLine1Placeholder}</p>
      <p className="location-address">{venue.addressLine2Placeholder}</p>
    </div>

    <div className="location-estate-illustration">
      <EstatePalaceSvg />
    </div>

    <GoldFramedCard variant="ivory" className="location-map-card">
      <StaticMapPreviewSvg />
    </GoldFramedCard>

    <div className="location-actions" role="group" aria-label="Venue map preview buttons">
      <button type="button" className="btn-burgundy-pill" disabled aria-disabled="true">
        {venue.viewLocationLabel}
      </button>
      <button type="button" className="btn-ivory-pill" disabled aria-disabled="true">
        {venue.getDirectionsLabel}
      </button>
    </div>

    <span className="stage-preview-pill">{venue.mapPreviewNote}</span>
  </section>
);
