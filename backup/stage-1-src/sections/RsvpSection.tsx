import React from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { BurgundyRsvpSealSvg } from '../assets/WeddingIllustrations';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type { CoupleDetails, RsvpDetails } from '../data/weddingData';

interface RsvpSectionProps {
  rsvp: RsvpDetails;
  couple: CoupleDetails;
}

/**
 * Section 13: Confirm Your Attendance & Closing matching frames 00:42-00:48.
 * Shows the iconic burgundy RSVP wax seal, static "Kindly Reply" card preview
 * matching frame 00:44 (non-submitting in Stage 1), and closing signature.
 */
export const RsvpSection: React.FC<RsvpSectionProps> = ({ rsvp, couple }) => (
  <section
    id="rsvp"
    className="invite-section invite-rsvp-section"
    aria-label="RSVP and Closing"
  >
    <SectionHeader
      title={rsvp.sectionTitle}
      subtitle={rsvp.replyByPlaceholder}
      dividerVariant="floral"
    />

    <div className="rsvp-seal-stage">
      <BurgundyRsvpSealSvg label={rsvp.sealTitle} />
      <p className="cover-tap-prompt">{rsvp.sealPrompt}</p>
    </div>

    {/* Static preview of the Kindly Reply modal from frame 00:44 */}
    <GoldFramedCard variant="ivory" className="rsvp-preview-card">
      <h3 className="rsvp-preview__title">{rsvp.modalTitle}</h3>
      <p className="rsvp-preview__subtitle">{rsvp.modalSubtitle}</p>

      <div className="rsvp-preview__form" aria-label="Static RSVP form preview">
        <div className="rsvp-field">
          <label htmlFor="preview-guest-name">Your name</label>
          <input
            id="preview-guest-name"
            type="text"
            placeholder={rsvp.nameFieldPlaceholder}
            disabled
          />
        </div>

        <div className="rsvp-field">
          <span>{rsvp.attendanceQuestion}</span>
          <div className="rsvp-toggle-row">
            <button type="button" className="rsvp-choice rsvp-choice--active" disabled>
              {rsvp.acceptLabel}
            </button>
            <button type="button" className="rsvp-choice" disabled>
              {rsvp.declineLabel}
            </button>
          </div>
        </div>

        <div className="rsvp-field">
          <span>{rsvp.guestCountLabel}</span>
          <div className="rsvp-stepper">
            <span aria-hidden="true">&minus;</span>
            <span>1</span>
            <span aria-hidden="true">+</span>
          </div>
        </div>

        <div className="rsvp-field">
          <label htmlFor="preview-guest-msg">Message</label>
          <textarea
            id="preview-guest-msg"
            rows={2}
            placeholder={rsvp.messagePlaceholder}
            disabled
          />
        </div>

        <button type="button" className="btn-burgundy-pill btn-burgundy-pill--full" disabled>
          {rsvp.submitPreviewLabel}
        </button>
      </div>
    </GoldFramedCard>

    <footer className="invite-closing-footer">
      <p className="closing-script-headline">{couple.closingHeadline}</p>
      <p className="closing-couple-names">
        {couple.brideFirstName} &amp; {couple.groomFirstName}
      </p>
    </footer>

    <CornerFloralCluster position="bottom-left" />
    <CornerFloralCluster position="bottom-right" />
  </section>
);
