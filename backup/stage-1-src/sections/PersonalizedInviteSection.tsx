import React from 'react';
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
 * Section 12: Static Personalized Invitation Preview (Stage 1).
 * Uses editable placeholder data from `weddingData` with zero backend/fake URLs.
 */
export const PersonalizedInviteSection: React.FC<PersonalizedInviteSectionProps> = ({
  template,
  sampleGuest,
  ceremonies,
}) => {
  const invitedCeremonies = ceremonies.filter((c) =>
    sampleGuest.invitedCeremonyIds.includes(c.id),
  );

  return (
    <section
      id="personalized-invitation"
      className="invite-section invite-personalized-section"
      aria-label="Personalized Guest Invitation Preview"
    >
      <SectionHeader
        title={template.sectionTitle}
        subtitle={template.eyebrow}
        dividerVariant="floral"
      />

      <GoldFramedCard variant="ivory" className="personal-invite-card">
        <span className="personal-invite__pill">Static Guest Preview</span>

        <h3 className="personal-invite__salutation">
          {sampleGuest.salutationPrefix} {sampleGuest.guestDisplayNamePlaceholder},
        </h3>

        <p className="personal-invite__body">{template.greetingBody}</p>
        <p className="personal-invite__note">{sampleGuest.personalNote}</p>

        <div className="personal-invite__events">
          <p className="personal-invite__sublabel">
            Ceremonies Included in This Guest Preview:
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
            <span className="personal-invite__meta-title">Unique Guest Link (Planned)</span>
            <code className="personal-invite__code">{template.linkPatternPreview}</code>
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
                Pass ID Placeholder: {sampleGuest.qrPassPlaceholderCode}
              </p>
              <p className="personal-invite__meta-desc">
                Max Party Size Placeholder: {sampleGuest.maxPartySize} Guests
              </p>
            </div>
          </div>
        </div>

        <div className="personal-invite__whatsapp-preview">
          <span className="personal-invite__meta-title">
            {template.whatsappPreviewLabel}
          </span>
          <p className="personal-invite__whatsapp-copy">
            &ldquo;{sampleGuest.whatsappSharePreviewText}&rdquo;
          </p>
        </div>

        <p className="personal-invite__signature">{template.closingSignature}</p>
        <p className="personal-invite__privacy">{template.privacyGuarantee}</p>
      </GoldFramedCard>
    </section>
  );
};
