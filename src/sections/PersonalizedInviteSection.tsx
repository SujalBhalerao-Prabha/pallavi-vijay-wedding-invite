import React, { useMemo, useState } from 'react';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type {
  CeremonyDetails,
  GuestInvitationRecord,
  PersonalInvitationTemplate,
} from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';
import { buildGuestInviteUrl } from '../lib/guestInvite';
import { buildQrMatrix } from '../lib/qr';

interface PersonalizedInviteSectionProps {
  template: PersonalInvitationTemplate;
  activeGuest: GuestInvitationRecord;
  isPersonalizedFromUrl: boolean;
  inviteUrl: string;
  ceremonies: CeremonyDetails[];
}

/**
 * Personalized guest invitation pass:
 * - Resolves URL-based guest passes (`/invite/:token` or `?to=...`)
 * - Generates genuine vector QR matrix SVG for the guest's unique invitation link
 * - Respects event-specific `invitedCeremonyIds` and `maxPartySize`
 * - Supports live preview link & QR generation without storing or exposing any guest directory
 */
export const PersonalizedInviteSection: React.FC<PersonalizedInviteSectionProps> = ({
  activeGuest,
  isPersonalizedFromUrl,
  inviteUrl,
  ceremonies,
}) => {
  const { t } = useI18n();
  const [customGuestName, setCustomGuestName] = useState(
    isPersonalizedFromUrl && activeGuest.guestDisplayNamePlaceholder !== '[Guest Name]'
      ? activeGuest.guestDisplayNamePlaceholder
      : '',
  );
  const [copied, setCopied] = useState(false);

  const displayName = customGuestName.trim() || t('personal.guestPlaceholder');

  const invitedCeremonies = ceremonies.filter((c) =>
    activeGuest.invitedCeremonyIds.includes(c.id),
  );

  const generatedInvite = useMemo(() => {
    if (isPersonalizedFromUrl && !customGuestName.trim()) {
      return {
        url: inviteUrl,
        passCode: activeGuest.qrPassPlaceholderCode,
      };
    }
    return buildGuestInviteUrl(
      customGuestName,
      activeGuest.invitedCeremonyIds,
      activeGuest.maxPartySize,
    );
  }, [
    isPersonalizedFromUrl,
    inviteUrl,
    activeGuest.qrPassPlaceholderCode,
    activeGuest.invitedCeremonyIds,
    activeGuest.maxPartySize,
    customGuestName,
  ]);

  const qrMatrix = useMemo(
    () => buildQrMatrix(generatedInvite.url),
    [generatedInvite.url],
  );
  const qrSize = qrMatrix.length;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(generatedInvite.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="personalized-invitation"
      className="scene-section scene-peach-silk invite-personalized-section"
      data-scene
      aria-label={t('personal.title')}
    >
      <div className="narrow-col">
        <div data-anim>
          <SectionHeader
            title={t('personal.title')}
            subtitle={t('personal.eyebrow')}
            dividerVariant="floral"
          />
        </div>

        <div data-anim="zoom" data-delay="1">
          <GoldFramedCard variant="ivory" className="personal-invite-card">
            <div className="personal-invite__editor">
              <label htmlFor="guest-preview-input" className="personal-invite__editor-label">
                {t('personal.editorLabel')}
              </label>
              <input
                id="guest-preview-input"
                type="text"
                className="personal-invite__editor-input"
                placeholder={t('personal.guestPlaceholder')}
                value={customGuestName}
                onChange={(e) => setCustomGuestName(e.target.value)}
                maxLength={48}
              />
            </div>

            <h3 className="personal-invite__salutation">
              {t('personal.salutation')} {displayName},
            </h3>

            <p className="personal-invite__body">{t('personal.body')}</p>
            <p className="personal-invite__note">{t('personal.note')}</p>

            <div className="personal-invite__events">
              <p className="personal-invite__sublabel">{t('personal.eventsTitle')}</p>
              <ul className="personal-invite__event-tags">
                {invitedCeremonies.map((ceremony) => (
                  <li key={ceremony.id} className="personal-invite__event-tag">
                    {t(`ceremony.${ceremony.id}.title`)}
                  </li>
                ))}
              </ul>
            </div>

            <div className="personal-invite__meta-grid">
              <div className="personal-invite__meta-box">
                <span className="personal-invite__meta-title">
                  {t('personal.linkTitle')}
                </span>
                <code className="personal-invite__code">{generatedInvite.url}</code>
                <button
                  type="button"
                  className="btn-outline-gold personal-copy-btn"
                  onClick={handleCopyLink}
                >
                  {copied ? t('personal.copied') : t('personal.copyLink')}
                </button>
              </div>

              <div className="personal-invite__meta-box personal-invite__qr-box">
                <div className="qr-vector-frame" aria-label={t('personal.qrTitle')}>
                  <svg
                    viewBox={`0 0 ${qrSize + 2} ${qrSize + 2}`}
                    className="qr-vector-svg"
                    shapeRendering="crispEdges"
                    role="img"
                    aria-label={`${t('personal.qrTitle')} ${generatedInvite.passCode}`}
                  >
                    <rect width="100%" height="100%" fill="#FFFDF8" />
                    {qrMatrix.map((row, r) =>
                      row.map((cell, c) =>
                        cell ? (
                          <rect
                            key={`${r}-${c}`}
                            x={c + 1}
                            y={r + 1}
                            width="1"
                            height="1"
                            fill="#4A070F"
                          />
                        ) : null,
                      ),
                    )}
                  </svg>
                </div>
                <div className="personal-invite__qr-meta">
                  <span className="personal-invite__meta-title">
                    {t('personal.qrTitle')}
                  </span>
                  <p className="personal-invite__meta-desc">
                    {t('personal.passRef')}: {generatedInvite.passCode}
                  </p>
                  <p className="personal-invite__meta-desc">
                    {t('personal.partyAllowance')}: {activeGuest.maxPartySize}{' '}
                    {activeGuest.maxPartySize > 1
                      ? t('personal.guestsUnit')
                      : t('personal.guestUnit')}
                  </p>
                </div>
              </div>
            </div>

            <p className="personal-invite__signature">{t('personal.signature')}</p>
            <p className="personal-invite__privacy">{t('personal.privacy')}</p>
          </GoldFramedCard>
        </div>
      </div>
    </section>
  );
};
