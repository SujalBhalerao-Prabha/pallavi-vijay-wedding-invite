import React, { useEffect, useState } from 'react';
import { CornerFloralCluster } from '../assets/FloralDecorations';
import { BurgundyRsvpSealSvg } from '../assets/WeddingIllustrations';
import { Dust } from '../components/Dust';
import { GoldFramedCard } from '../components/GoldFramedCard';
import { SectionHeader } from '../components/SectionHeader';
import type { GuestInvitationRecord } from '../data/weddingData';
import { useI18n } from '../i18n/I18nContext';
import { submitRsvp, type RsvpSubmissionResult } from '../lib/rsvpService';

interface RsvpSectionProps {
  activeGuest: GuestInvitationRecord;
  reducedMotion: boolean;
}

const NAME_RE = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]{1,58}$/u;

/**
 * Interactive burgundy wax-seal RSVP presentation:
 * - Enforces each guest's permitted `maxPartySize`
 * - Validates required guest name & party size before submission
 * - Uses `submitRsvp()` database adapter and never displays fake database saves
 */
export const RsvpSection: React.FC<RsvpSectionProps> = ({
  activeGuest,
  reducedMotion,
}) => {
  const { t } = useI18n();
  const maxParty = Math.max(1, activeGuest.maxPartySize);

  const [formOpen, setFormOpen] = useState(false);
  const [guestName, setGuestName] = useState(
    activeGuest.guestDisplayNamePlaceholder !== '[Guest Name]'
      ? activeGuest.guestDisplayNamePlaceholder
      : '',
  );
  const [attending, setAttending] = useState<'accept' | 'decline'>('accept');
  const [partyCount, setPartyCount] = useState(1);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RsvpSubmissionResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    setPartyCount((c) => Math.min(maxParty, Math.max(1, c)));
  }, [maxParty]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedName = guestName.trim();
    if (!NAME_RE.test(trimmedName)) {
      setErrorMsg(t('rsvp.errName'));
      return;
    }

    const effectiveCount = attending === 'accept' ? partyCount : 0;
    if (attending === 'accept' && (effectiveCount < 1 || effectiveCount > maxParty)) {
      setErrorMsg(t('rsvp.errCount'));
      return;
    }

    setSubmitting(true);
    const res = await submitRsvp({
      guestId: activeGuest.guestId,
      inviteToken: activeGuest.inviteToken,
      guestName: trimmedName,
      attending,
      partyCount: effectiveCount,
      maxPartySize: maxParty,
      invitedCeremonyIds: activeGuest.invitedCeremonyIds,
      message: message.trim(),
      submittedAtIso: new Date().toISOString(),
    });
    setSubmitting(false);

    if (res.status === 'error') {
      setErrorMsg(t('rsvp.errServer'));
      setResult(res);
      return;
    }

    setResult(res);
  };

  const handleCopySummary = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="scene-section scene-burgundy-closing invite-rsvp-section"
      data-scene
      aria-label={t('rsvp.title')}
    >
      <Dust count={16} reducedMotion={reducedMotion} />

      <div className="narrow-col rsvp-inner">
        <div data-anim>
          <SectionHeader
            title={t('rsvp.title')}
            subtitle={t('rsvp.replyBy')}
            dividerVariant="floral"
          />
        </div>

        <div className="rsvp-seal-stage" data-anim="zoom" data-delay="1">
          <button
            type="button"
            className={`rsvp-seal-btn${formOpen ? ' is-open' : ''}`}
            onClick={() => {
              setFormOpen((prev) => !prev);
              setResult(null);
              setErrorMsg(null);
            }}
            aria-expanded={formOpen}
            aria-controls="rsvp-reply-card"
            aria-label={`${t('rsvp.sealTitle')} — ${t('rsvp.sealPrompt')}`}
          >
            <span className="rsvp-seal-glow" aria-hidden="true" />
            <BurgundyRsvpSealSvg label={t('rsvp.sealTitle')} />
          </button>
          <p className="cover-tap-prompt">
            {formOpen ? t('rsvp.openPrompt') : t('rsvp.sealPrompt')}
          </p>
        </div>

        <div
          id="rsvp-reply-card"
          className={`rsvp-card-collapse${formOpen ? ' is-expanded' : ''}`}
        >
          <GoldFramedCard variant="ivory" className="rsvp-preview-card">
            <h3 className="rsvp-preview__title">{t('rsvp.modalTitle')}</h3>
            <p className="rsvp-preview__subtitle">{t('rsvp.modalSub')}</p>

            {result && result.status !== 'error' ? (
              <div className="rsvp-confirmation-box" role="status">
                <p className="rsvp-confirmation-title">
                  {result.persisted
                    ? attending === 'accept'
                      ? t('rsvp.savedTitle')
                      : t('rsvp.savedDeclineTitle')
                    : t('rsvp.previewTitle')}
                </p>
                <p className="rsvp-confirmation-copy">
                  {result.persisted
                    ? `${t('personal.passRef')}: ${result.referenceId}`
                    : t('rsvp.previewDesc')}
                </p>
                <pre className="rsvp-summary-pre">{result.summaryText}</pre>
                <div className="rsvp-result-actions">
                  <button
                    type="button"
                    className="btn-outline-gold"
                    onClick={handleCopySummary}
                  >
                    {copiedSummary ? t('rsvp.copiedSummary') : t('rsvp.copySummary')}
                  </button>
                  <button
                    type="button"
                    className="btn-ivory-pill"
                    onClick={() => setResult(null)}
                  >
                    {t('rsvp.edit')}
                  </button>
                </div>
              </div>
            ) : (
              <form className="rsvp-preview__form" onSubmit={handleSubmit} noValidate>
                <div className="rsvp-field">
                  <label htmlFor="rsvp-guest-name">{t('rsvp.nameLabel')} *</label>
                  <input
                    id="rsvp-guest-name"
                    type="text"
                    required
                    placeholder={t('rsvp.namePlaceholder')}
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    maxLength={60}
                  />
                </div>

                <div className="rsvp-field">
                  <span>{t('rsvp.attendingQ')}</span>
                  <div className="rsvp-toggle-row">
                    <button
                      type="button"
                      className={`rsvp-choice${attending === 'accept' ? ' rsvp-choice--active' : ''}`}
                      onClick={() => setAttending('accept')}
                    >
                      {t('rsvp.accept')}
                    </button>
                    <button
                      type="button"
                      className={`rsvp-choice${attending === 'decline' ? ' rsvp-choice--active' : ''}`}
                      onClick={() => setAttending('decline')}
                    >
                      {t('rsvp.decline')}
                    </button>
                  </div>
                </div>

                {attending === 'accept' && (
                  <div className="rsvp-field">
                    <span>{t('rsvp.countLabel')}</span>
                    <div className="rsvp-stepper">
                      <button
                        type="button"
                        className="rsvp-stepper-btn"
                        onClick={() => setPartyCount((c) => Math.max(1, c - 1))}
                        aria-label="Decrease guests"
                        disabled={partyCount <= 1}
                      >
                        &minus;
                      </button>
                      <span>{partyCount}</span>
                      <button
                        type="button"
                        className="rsvp-stepper-btn"
                        onClick={() => setPartyCount((c) => Math.min(maxParty, c + 1))}
                        aria-label="Increase guests"
                        disabled={partyCount >= maxParty}
                      >
                        +
                      </button>
                    </div>
                    <span className="rsvp-party-hint">
                      {t('rsvp.maxAllowed')} {maxParty}
                    </span>
                  </div>
                )}

                <div className="rsvp-field">
                  <label htmlFor="rsvp-guest-msg">{t('rsvp.msgLabel')}</label>
                  <textarea
                    id="rsvp-guest-msg"
                    rows={2}
                    placeholder={t('rsvp.msgPlaceholder')}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    maxLength={240}
                  />
                </div>

                {errorMsg && (
                  <p className="rsvp-error-msg" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-burgundy-pill btn-burgundy-pill--full btn-shimmer-hover"
                  disabled={submitting}
                >
                  {submitting ? t('rsvp.submitting') : t('rsvp.submit')}
                </button>
              </form>
            )}
          </GoldFramedCard>
        </div>

        <footer className="invite-closing-footer" data-anim data-delay="2">
          <p className="closing-script-headline">{t('rsvp.closingHeadline')}</p>
          <p className="closing-couple-names">{t('cover.coupleNames')}</p>
        </footer>
      </div>

      <CornerFloralCluster position="bottom-left" className="closing-floral closing-floral--bl" />
      <CornerFloralCluster position="bottom-right" className="closing-floral closing-floral--br" />
    </section>
  );
};
