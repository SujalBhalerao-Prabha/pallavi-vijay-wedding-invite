import React, { useState } from 'react';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type {
  CeremonyDetails,
  GuestInvitationRecord,
  PersonalInvitationTemplate,
} from '../data/weddingData';

interface PersonalizedInviteSectionProps {
  template: PersonalInvitationTemplate;
  sampleGuest: GuestInvitationRecord;
  ceremonies: CeremonyDetails[];
}

/**
 * Section 9/12: Polished personalized invitation preview.
 * Displays "Dear [Guest Name]," with editable live preview input (never inventing names),
 * prepared for future unique invitation URLs, guest-specific event access, and QR passes.
 */
export const PersonalizedInviteSection: React.FC<PersonalizedInviteSectionProps> = ({
  template,
  sampleGuest,
  ceremonies,
}) => {
  const [customGuestName, setCustomGuestName] = useState('');
  const displayName = customGuestName.trim() || sampleGuest.guestDisplayNamePlaceholder;

  const invitedCeremonies = ceremonies.filter((c) =>
    sampleGuest.invitedCeremonyIds.includes(c.id),
  );

  return (
    <section
      id="personalized-invitation"
      className="scene-section scene-peach-silk invite-personalized-section"
      data-scene
      aria-label="Personalized Guest Invitation Preview"
    >
      <div className="narrow-col">
        <div data-anim>
          <SectionHeader
            title={template.sectionTitle}
            subtitle={template.eyebrow}
            dividerVariant="floral"
          />
        </div>

        <div data-anim="zoom" data-delay="1">
          <GoldFramedCard variant="ivory" className="personal-invite-card">
            <div className="personal-invite__editor">
              <label htmlFor="guest-preview-input" className="personal-invite__editor-label">
                Preview Guest Name (Optional)
              </label>
              <input
                id="guest-preview-input"
                type="text"
                className="personal-invite__editor-input"
                placeholder={sampleGuest.guestDisplayNamePlaceholder}
                value={customGuestName}
                onChange={(e) => setCustomGuestName(e.target.value)}
                maxLength={48}
              />
            </div>

            <h3 className="personal-invite__salutation">
              {sampleGuest.salutationPrefix} {displayName},
            </h3>

            <p className="personal-invite__body">{template.greetingBody}</p>
            <p className="personal-invite__note">{sampleGuest.personalNote}</p>

            <div className="personal-invite__events">
              <p className="personal-invite__sublabel">
                Ceremonies Included in Invitation:
              </p>
              <ul className="personal-invite__event-tags">
                {invitedCeremonies.map((ceremony) => (
                  <li key={ceremony.id} className="personal-invite__event-tag">
                    {ceremony.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="personal-invite__meta-grid">
              <div className="personal-invite__meta-box">
                <span className="personal-invite__meta-title">
                  Unique Invitation Link Architecture
                </span>
                <code className="personal-invite__code">
                  {template.linkPatternPreview}
                </code>
              </div>

              <div className="personal-invite__meta-box personal-invite__qr-box">
                <div className="qr-placeholder-frame" aria-label="Future QR pass preview box">
                  <span className="qr-placeholder-grid" aria-hidden="true" />
                  <span className="qr-placeholder-label">QR PASS</span>
                </div>
                <div>
                  <span className="personal-invite__meta-title">
                    {template.qrPassPreviewLabel}
                  </span>
                  <p className="personal-invite__meta-desc">
                    Pass Reference: {sampleGuest.qrPassPlaceholderCode}
                  </p>
                  <p className="personal-invite__meta-desc">
                    Party Allowance Placeholder: {sampleGuest.maxPartySize} Guests
                  </p>
                </div>
              </div>
            </div>

            <p className="personal-invite__signature">{template.closingSignature}</p>
            <p className="personal-invite__privacy">{template.privacyGuarantee}</p>
          </GoldFramedCard>
        </div>
      </div>
    </section>
  );
};
