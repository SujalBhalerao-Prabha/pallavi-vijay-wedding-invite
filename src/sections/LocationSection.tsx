import React, { useState } from 'react';
import {
  EstatePalaceSvg,
  GlowingCandlesSvg,
  StaticMapPreviewSvg,
} from '../assets/WeddingIllustrations';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type { VenueDetails } from '../data/weddingData';

interface LocationSectionProps {
  venue: VenueDetails;
}

/**
 * Section 7/10: Champagne satin-inspired Venue Reveal (reference-video2 00:18-00:21).
 * Layered fabric-like sheen, ornate gold frame, vector estate illustration,
 * animated venue title, and interactive preview feedback for future Maps link.
 */
export const LocationSection: React.FC<LocationSectionProps> = ({ venue }) => {
  const [mapNotice, setMapNotice] = useState<string | null>(null);

  const handlePreviewClick = (action: 'location' | 'directions') => {
    setMapNotice(
      action === 'location'
        ? 'Venue coordinates and Google Maps link will unlock once the venue is confirmed.'
        : 'Turn-by-turn directions will activate as soon as the venue address is finalized.',
    );
  };

  return (
    <section
      id="location"
      className="scene-section scene-champagne-satin invite-location-section"
      data-scene
      aria-label="Wedding Venue and Location"
    >
      <div className="satin-drape-waves" aria-hidden="true" />
      <div className="satin-glint-sweep" aria-hidden="true" />

      <div className="narrow-col location-inner">
        <div data-anim>
          <SectionHeader title={venue.sectionTitle} dividerVariant="floral" />
        </div>

        <div className="location-summary" data-anim data-delay="1">
          <h3 className="location-venue-name">{venue.venueNamePlaceholder}</h3>
          <div className="gold-line gold-line--centered" aria-hidden="true" />
          <p className="location-date-time">
            {venue.dateLabel} &bull; {venue.timePlaceholder}
          </p>
          <p className="location-address">{venue.addressLine1Placeholder}</p>
          <p className="location-address">{venue.addressLine2Placeholder}</p>
        </div>

        <div className="location-estate-illustration" data-anim="zoom" data-delay="2">
          <GoldFramedCard variant="ivory" className="location-estate-frame">
            <EstatePalaceSvg />
          </GoldFramedCard>
        </div>

        <div data-anim="zoom" data-delay="3">
          <GoldFramedCard variant="ivory" className="location-map-card">
            <StaticMapPreviewSvg />
          </GoldFramedCard>
        </div>

        <div
          className="location-actions"
          role="group"
          aria-label="Venue map preview buttons"
          data-anim
          data-delay="4"
        >
          <button
            type="button"
            className="btn-burgundy-pill btn-shimmer-hover"
            onClick={() => handlePreviewClick('location')}
          >
            {venue.viewLocationLabel}
          </button>
          <button
            type="button"
            className="btn-ivory-pill btn-shimmer-hover"
            onClick={() => handlePreviewClick('directions')}
          >
            {venue.getDirectionsLabel}
          </button>
        </div>

        {mapNotice && (
          <p className="interactive-feedback-banner" role="status">
            {mapNotice}
          </p>
        )}

        <div className="location-candles-accent" aria-hidden="true" data-anim data-delay="4">
          <GlowingCandlesSvg />
        </div>
      </div>
    </section>
  );
};
