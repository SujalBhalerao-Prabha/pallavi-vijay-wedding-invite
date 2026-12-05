import React, { useState } from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { BurgundyRsvpSealSvg } from '../assets/WeddingIllustrations';
import { Dust } from '../components/Dust';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type { CoupleDetails, RsvpDetails } from '../data/weddingData';

interface RsvpSectionProps {
  rsvp: RsvpDetails;
  couple: CoupleDetails;
  reducedMotion: boolean;
}

/**
 * Section 10/13: Interactive burgundy wax-seal RSVP presentation with
 * tactile gold hover/press effects, smooth form expansion, party stepper,
 * and immediate confirmation feedback (client-side preview only, no backend).
 */
export const RsvpSection: React.FC<RsvpSectionProps> = ({
  rsvp,
  couple,
  reducedMotion,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [attending, setAttending] = useState<'accept' | 'decline'>('accept');
  const [partyCount, setPartyCount] = useState(1);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      className="scene-section scene-burgundy-closing invite-rsvp-section"
      data-scene
      aria-label="RSVP and Closing"
    >
      <Dust count={16} reducedMotion={reducedMotion} />

      <div className="narrow-col rsvp-inner">
        <div data-anim>
          <SectionHeader
            title={rsvp.sectionTitle}
            subtitle={rsvp.replyByPlaceholder}
            dividerVariant="floral"
          />
        </div>

        <div className="rsvp-seal-stage" data-anim="zoom" data-delay="1">
          <button
            type="button"
            className={`rsvp-seal-btn${formOpen ? ' is-open' : ''}`}
            onClick={() => {
              setFormOpen((prev) => !prev);
              setSubmitted(false);
            }}
            aria-expanded={formOpen}
            aria-controls="rsvp-reply-card"
          >
            <span className="rsvp-seal-glow" aria-hidden="true" />
            <BurgundyRsvpSealSvg label={rsvp.sealTitle} />
          </button>
          <p className="cover-tap-prompt">
            {formOpen ? 'Complete your response below' : rsvp.sealPrompt}
          </p>
        </div>

        <div
          id="rsvp-reply-card"
          className={`rsvp-card-collapse${formOpen ? ' is-expanded' : ''}`}
        >
          <GoldFramedCard variant="ivory" className="rsvp-preview-card">
            <h3 className="rsvp-preview__title">{rsvp.modalTitle}</h3>
            <p className="rsvp-preview__subtitle">{rsvp.modalSubtitle}</p>

            {submitted ? (
              <div className="rsvp-confirmation-box" role="status">
                <p className="rsvp-confirmation-title">
                  {attending === 'accept'
                    ? 'Joyfully Noted!'
                    : 'Thank You for Letting Us Know'}
                </p>
                <p className="rsvp-confirmation-copy">
                  {attending === 'accept'
                    ? `Thank you${guestName.trim() ? `, ${guestName.trim()}` : ''}. Your preview response for ${partyCount} guest${partyCount > 1 ? 's' : ''} has been captured in this browser session. Live RSVP saving will activate once guest links go live.`
                    : `Thank you${guestName.trim() ? `, ${guestName.trim()}` : ''}. Your response has been captured for this preview session.`}
                </p>
                <button
                  type="button"
                  className="btn-ivory-pill"
                  onClick={() => setSubmitted(false)}
                >
                  Edit Response
                </button>
              </div>
            ) : (
              <form className="rsvp-preview__form" onSubmit={handleSubmit}>
                <div className="rsvp-field">
                  <label htmlFor="rsvp-guest-name">Your name</label>
                  <input
                    id="rsvp-guest-name"
                    type="text"
                    placeholder={rsvp.nameFieldPlaceholder}
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    maxLength={60}
                  />
                </div>

                <div className="rsvp-field">
                  <span>{rsvp.attendanceQuestion}</span>
                  <div className="rsvp-toggle-row">
                    <button
                      type="button"
                      className={`rsvp-choice${attending === 'accept' ? ' rsvp-choice--active' : ''}`}
                      onClick={() => setAttending('accept')}
                    >
                      {rsvp.acceptLabel}
                    </button>
                    <button
                      type="button"
                      className={`rsvp-choice${attending === 'decline' ? ' rsvp-choice--active' : ''}`}
                      onClick={() => setAttending('decline')}
                    >
                      {rsvp.declineLabel}
                    </button>
                  </div>
                </div>

                <div className="rsvp-field">
                  <span>{rsvp.guestCountLabel}</span>
                  <div className="rsvp-stepper">
                    <button
                      type="button"
                      className="rsvp-stepper-btn"
                      onClick={() => setPartyCount((c) => Math.max(1, c - 1))}
                      aria-label="Decrease guests"
                    >
                      &minus;
                    </button>
                    <span>{partyCount}</span>
                    <button
                      type="button"
                      className="rsvp-stepper-btn"
                      onClick={() => setPartyCount((c) => Math.min(6, c + 1))}
                      aria-label="Increase guests"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="rsvp-field">
                  <label htmlFor="rsvp-guest-msg">Message</label>
                  <textarea
                    id="rsvp-guest-msg"
                    rows={2}
                    placeholder={rsvp.messagePlaceholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={240}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-burgundy-pill btn-burgundy-pill--full btn-shimmer-hover"
                >
                  {rsvp.submitPreviewLabel}
                </button>
              </form>
            )}
          </GoldFramedCard>
        </div>

        <footer className="invite-closing-footer" data-anim data-delay="2">
          <p className="closing-script-headline">{couple.closingHeadline}</p>
          <p className="closing-couple-names">
            {couple.brideFirstName} &amp; {couple.groomFirstName}
          </p>
        </footer>
      </div>

      <CornerFloralCluster position="bottom-left" className="closing-floral closing-floral--bl" />
      <CornerFloralCluster position="bottom-right" className="closing-floral closing-floral--br" />
    </section>
  );
};
