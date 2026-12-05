import { useState } from "react";
import { CONTACT, USE_BACKEND_WHATSAPP } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { buildInvitation } from "@/lib/invitation";
import type { Invitation as InvitationData } from "@/lib/invitation";
import { createGuestApi, sendInvitation } from "@/lib/api";
import { renderQrSvgMarkup } from "@/lib/qr";
import { openOrDownloadRoyalPdfInvitation } from "@/lib/pdfInvitation";
import { clean, copyToClipboard, digitsOnly, openWhatsApp } from "@/lib/utils";
import { isName, isPhone } from "@/lib/validation";
import type { Errors } from "@/lib/validation";

const CATEGORIES = [
  "Bride Family",
  "Groom Family",
  "Relatives",
  "Friends",
  "VIP Guests",
  "Special Guests",
  "Other Guests"
] as const;

/**
 * Scene 25 — Generates a guest's personalized invitation link, unique QR code
 * entry pass, and downloadable Royal PDF Invitation card.
 */
export function Invitation() {
  const { t, pick, lang } = useI18n();
  const [guestName, setGuestName] = useState("");
  const [familyName, setFamilyName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [category, setCategory] = useState<string>("Relatives");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<(InvitationData & { qrPayload: string; guestCode: string }) | null>(null);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  const messageFor = (data: InvitationData) =>
    `Hello ${data.fullName} ❤️\n\n` +
    `We are delighted to invite you to celebrate the wedding of Pallavi & Vijay.\n` +
    `Wedding Date: 10 February 2027\n\n` +
    `Your presence would make our celebration even more special.\n\n` +
    `View your personal wedding invitation:\n${data.url}\n\n` +
    `With love,\nPallavi & Vijay Family.`;

  const create = async () => {
    const g = clean(guestName, 60);
    const f = clean(familyName, 60);
    const w = clean(whatsapp, 24);

    const next: Errors = {};
    if (!isName(g)) next.guestName = t("err.name");
    if (!isName(f)) next.familyName = t("err.family");
    if (!isPhone(w)) next.whatsapp = t("err.phone");
    setErrors(next);
    if (Object.keys(next).length) return;

    const baseData = buildInvitation(g, f);
    setBusy(true);

    try {
      const createdGuest = await createGuestApi({
        fullName: g,
        familyName: f,
        mobileNumber: digitsOnly(w),
        category,
        accompanyingGuests: 2
      });

      const guestCode = createdGuest.guestCode || `GUEST-${baseData.id}`;
      const qrPayload = createdGuest.qrCodePayload || `PV2027|${guestCode}|ROYAL`;

      setResult({
        ...baseData,
        id: guestCode,
        guestCode,
        qrPayload
      });
      setNote(t("invite.handoff"));

      if (USE_BACKEND_WHATSAPP) {
        setNote(t("invite.sending"));
        const res = await sendInvitation({
          guestName: g,
          familyName: f,
          whatsapp: digitsOnly(w),
          invitationId: guestCode,
          url: baseData.url
        });
        setNote(res.status === "sent" ? t("invite.sent") : t("invite.notConfigured"));
      }
    } catch {
      const guestCode = `GUEST-${baseData.id}`;
      setResult({
        ...baseData,
        id: guestCode,
        guestCode,
        qrPayload: `PV2027|${guestCode}|ROYAL`
      });
      setNote(t("invite.handoff"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="scene" id="invite">
      <div className="narrow">
        <div className="center" style={{ marginBottom: "clamp(26px, 5vw, 44px)" }}>
          <p className="kicker" data-anim>
            {t("invite.kicker")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("invite.title")}
          </h2>
          <p className="body" data-anim data-delay="2" style={{ marginTop: 20 }}>
            {t("invite.lede")}
          </p>
        </div>

        <div className="panel palace-card" data-anim data-delay="3">
          <div className="field">
            <label htmlFor="g-name">{t("invite.guestName")}</label>
            <input
              id="g-name"
              value={guestName}
              autoComplete="given-name"
              placeholder="Atharva"
              onChange={(e) => setGuestName(e.target.value)}
            />
            <span className="err">{errors.guestName}</span>
          </div>

          <div className="field">
            <label htmlFor="g-family">{t("invite.familyName")}</label>
            <input
              id="g-family"
              value={familyName}
              autoComplete="family-name"
              placeholder="Sudame"
              onChange={(e) => setFamilyName(e.target.value)}
            />
            <span className="err">{errors.familyName}</span>
          </div>

          <div className="field">
            <label htmlFor="g-wa">{t("invite.whatsapp")}</label>
            <input
              id="g-wa"
              value={whatsapp}
              inputMode="tel"
              placeholder="+91XXXXXXXXXX"
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            <span className="err">{errors.whatsapp}</span>
          </div>

          <div className="field">
            <label htmlFor="g-cat">{t("invite.category")}</label>
            <select id="g-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button type="button" className="gold-btn" onClick={create} disabled={busy}>
            {t("invite.create")}
          </button>
        </div>

        {result ? (
          <div className="letter palace-card">
            <p className="dear">
              {t("invite.dear")}
              {result.fullName} ({familyName} Family),
            </p>
            <p className="lp">{t("invite.body")}</p>
            <div className="lnames">
              {pick(WEDDING.bride.fullEn, WEDDING.bride.fullMr)}
              <br />
              <em style={{ fontFamily: "var(--editorial)", fontStyle: "italic", color: "var(--gold)" }}>
                &amp;
              </em>
              <br />
              {pick(WEDDING.groom.fullEn, WEDDING.groom.fullMr)}
            </div>
            <p className="lp" style={{ marginTop: 20 }}>
              {t("invite.closing")}
            </p>
            <p className="lnames" style={{ fontSize: "1rem" }}>
              {t("invite.signoff")}
            </p>

            <div className="qr-pass-box">
              <div
                className="qr-svg-wrap"
                dangerouslySetInnerHTML={{
                  __html: renderQrSvgMarkup(result.qrPayload, "#080706", "#F5F0E6")
                }}
              />
              <div className="kicker" style={{ fontSize: "0.52rem" }}>
                {t("invite.qrLabel")}
              </div>
              <p className="lid" style={{ marginTop: 8 }}>
                {t("invite.id")}
                {result.guestCode}
              </p>
            </div>

            <div className="linkbox">{result.url}</div>

            <div className="linkrow">
              <button
                type="button"
                className="ghost-btn"
                onClick={async () => {
                  const ok = await copyToClipboard(result.url);
                  if (ok) setNote(t("share.copied"));
                }}
              >
                {t("invite.copy")}
              </button>
              <button
                type="button"
                className="ghost-btn"
                onClick={() => openWhatsApp(digitsOnly(whatsapp), messageFor(result))}
              >
                {t("invite.send")}
              </button>
              <button
                type="button"
                className="gold-btn"
                onClick={() =>
                  openOrDownloadRoyalPdfInvitation({
                    guestCode: result.guestCode,
                    fullName: guestName.trim(),
                    familyName: familyName.trim(),
                    invitationUrl: result.url,
                    qrPayload: result.qrPayload,
                    lang
                  })
                }
              >
                {t("invite.downloadPdf")}
              </button>
            </div>

            <p className="note" aria-live="polite">
              {note}
            </p>
            {CONTACT.whatsapp ? null : <p className="note" />}
          </div>
        ) : null}
      </div>
    </section>
  );
}
