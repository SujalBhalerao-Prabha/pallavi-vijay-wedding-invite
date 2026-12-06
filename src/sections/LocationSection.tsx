import React from 'react';
import {
  EstatePalaceSvg,
  GlowingCandlesSvg,
  StaticMapPreviewSvg,
} from '../assets/WeddingIllustrations';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type { VenueDetails, WeddingDateDetails } from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';

interface LocationSectionProps {
  venue: VenueDetails;
  weddingDate: WeddingDateDetails;
}

function downloadWeddingIcs(venue: VenueDetails, weddingDate: WeddingDateDetails) {
  const locationText = venue.isVenueConfirmed
    ? `${venue.venueNamePlaceholder}, ${venue.addressLine1Placeholder}`
    : 'Venue to be confirmed';
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Pallavi & Vijay Wedding//EN',
    'BEGIN:VEVENT',
    `UID:pallavi-vijay-wedding-${weddingDate.isoDate}@invitation`,
    'DTSTAMP:20261206T000000Z',
    `DTSTART;VALUE=DATE:${weddingDate.isoDate.replace(/-/g, '')}`,
    'DTEND;VALUE=DATE:20270211',
    'SUMMARY:Pallavi & Vijay Wedding Ceremony',
    `LOCATION:${locationText}`,
    'DESCRIPTION:Wedding Celebration of Pallavi & Vijay - 10 February 2027',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Pallavi-Vijay-Wedding-10Feb2027.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Venue Reveal section:
 * - When `venue.isVenueConfirmed` is true, renders real external Google Maps & Directions links.
 * - While pending confirmation, displays an honest pending state and offers a real
 *   `.ics` calendar reminder download instead of misleading placeholder buttons.
 */
export const LocationSection: React.FC<LocationSectionProps> = ({
  venue,
  weddingDate,
}) => {
  const { t } = useI18n();

  const mapsHref =
    venue.googleMapsUrl ||
    (venue.coordinates
      ? `https://www.google.com/maps/search/?api=1&query=${venue.coordinates.lat},${venue.coordinates.lng}`
      : undefined);

  const directionsHref =
    venue.directionsUrl ||
    (venue.coordinates
      ? `https://www.google.com/maps/dir/?api=1&destination=${venue.coordinates.lat},${venue.coordinates.lng}`
      : mapsHref);

  return (
    <section
      id="location"
      className="scene-section scene-champagne-satin invite-location-section"
      data-scene
      aria-label={t('venue.title')}
    >
      <div className="satin-drape-waves" aria-hidden="true" />
      <div className="satin-glint-sweep" aria-hidden="true" />

      <div className="narrow-col location-inner">
        <div data-anim>
          <SectionHeader title={t('venue.title')} dividerVariant="floral" />
        </div>

        <div className="location-summary" data-anim data-delay="1">
          <h3 className="location-venue-name">
            {venue.isVenueConfirmed ? venue.venueNamePlaceholder : t('venue.nameTba')}
          </h3>
          <div className="gold-line gold-line--centered" aria-hidden="true" />
          <p className="location-date-time">
            {t('venue.dateLabel')} &bull;{' '}
            {weddingDate.ceremonyStartTime24h
              ? `${weddingDate.ceremonyStartTime24h} ${weddingDate.venueTimezoneLabel}`
              : t('common.timeTba')}
          </p>
          <p className="location-address">
            {venue.isVenueConfirmed ? venue.addressLine1Placeholder : t('venue.addr1Tba')}
          </p>
          <p className="location-address">
            {venue.isVenueConfirmed ? venue.addressLine2Placeholder : t('venue.addr2Tba')}
          </p>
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

        {venue.isVenueConfirmed && mapsHref ? (
          <div
            className="location-actions"
            role="group"
            aria-label="Venue map links"
            data-anim
            data-delay="4"
          >
            <a
              href={mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-burgundy-pill btn-shimmer-hover location-link-btn"
            >
              {t('venue.openMaps')}
            </a>
            {directionsHref && (
              <a
                href={directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ivory-pill btn-shimmer-hover location-link-btn"
              >
                {t('venue.directions')}
              </a>
            )}
            <button
              type="button"
              className="btn-outline-gold"
              onClick={() => downloadWeddingIcs(venue, weddingDate)}
            >
              {t('venue.addCalendar')}
            </button>
          </div>
        ) : (
          <div className="location-pending-box" data-anim data-delay="4">
            <p className="interactive-feedback-banner" role="status">
              {t('venue.pendingNotice')}
            </p>
            <button
              type="button"
              className="btn-ivory-pill btn-shimmer-hover"
              onClick={() => downloadWeddingIcs(venue, weddingDate)}
            >
              {t('venue.addCalendar')}
            </button>
          </div>
        )}

        <div className="location-candles-accent" aria-hidden="true" data-anim data-delay="4">
          <GlowingCandlesSvg />
        </div>
      </div>
    </section>
  );
};
