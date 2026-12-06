import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { readInvitedName } from "@/lib/invitation";
import { fetchGuestsList } from "@/lib/api";
import { renderQrSvgMarkup } from "@/lib/qr";
import { openOrDownloadRoyalPdfInvitation } from "@/lib/pdfInvitation";

interface InviteMeta {
  guestCode: string;
  fullName: string;
  familyName: string;
  qrPayload: string;
  url: string;
}

/**
 * Shown when a guest opens their personalized invitation link:
 * - /invite/GUEST-1024
 * - ?invite=GUEST-1024
 * - ?to=atharva-sudame-X7K92
 * Never exposes guest phone numbers in public URLs.
 */
export function Welcome() {
  const { t, lang } = useI18n();
  const [meta, setMeta] = useState<InviteMeta | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const pathMatch = window.location.pathname.match(/\/invite\/([A-Za-z0-9_-]+)/);
    const queryInvite = new URLSearchParams(window.location.search).get("invite");
    const tokenOrCode = pathMatch?.[1] || queryInvite;

    if (tokenOrCode) {
      void fetch(`/api/invitations/${encodeURIComponent(tokenOrCode)}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error("not found"))))
        .then((data: { ok: boolean; guest?: { guestCode: string; fullName: string; familyName: string; qrCodePayload: string; url: string } }) => {
          if (data.guest) {
            setMeta({
              guestCode: data.guest.guestCode,
              fullName: data.guest.fullName,
              familyName: data.guest.familyName,
              qrPayload: data.guest.qrCodePayload,
              url: data.guest.url
            });
          }
        })
        .catch(async () => {
          const all = await fetchGuestsList();
          const found = all.find(
            (g) =>
              g.guestCode.toUpperCase() === tokenOrCode.toUpperCase() ||
              g.invitationToken === tokenOrCode
          );
          if (found) {
            setMeta({
              guestCode: found.guestCode,
              fullName: found.fullName,
              familyName: found.familyName,
              qrPayload: found.qrCodePayload,
              url: found.invitationUrl
            });
          } else {
            setMeta({
              guestCode: tokenOrCode.toUpperCase(),
              fullName: "Honoured Guest",
              familyName: "Family",
              qrPayload: `PV2027|${tokenOrCode.toUpperCase()}|ROYAL`,
              url: window.location.href
            });
          }
        });
      return;
    }

    const legacyName = readInvitedName(window.location.search);
    if (legacyName) {
      const parts = legacyName.split(" ");
      const familyName = parts.length > 1 ? parts[parts.length - 1] : "Family";
      setMeta({
        guestCode: "GUEST-1024",
        fullName: legacyName,
        familyName,
        qrPayload: `PV2027|GUEST-1024|${legacyName}`,
        url: window.location.href
      });
    }
  }, []);

  if (!meta || dismissed) return null;

  return (
    <div className="welcome on">
      <p className="w-k">{t("welcome.kicker")}</p>
      <div className="w-n">
        {lang === "mr"
          ? `प्रिय ${meta.familyName} परिवार (${meta.fullName})`
          : `Dear ${meta.familyName} Family (${meta.fullName})`}
      </div>
      <div className="rule rule-sm" style={{ width: 120 }} />
      <p className="w-t">{t("welcome.text")}</p>

      <div className="qr-pass-box" style={{ marginTop: 8 }}>
        <div
          className="qr-svg-wrap"
          dangerouslySetInnerHTML={{
            __html: renderQrSvgMarkup(meta.qrPayload, "#080706", "#F5F0E6")
          }}
        />
        <div className="kicker" style={{ fontSize: "0.52rem" }}>
          {t("invite.qrLabel")} · {meta.guestCode}
        </div>
      </div>

      <div className="linkrow">
        <button type="button" className="gold-btn" onClick={() => setDismissed(true)}>
          {t("welcome.open")}
        </button>
        <button
          type="button"
          className="ghost-btn"
          onClick={() =>
            openOrDownloadRoyalPdfInvitation({
              guestCode: meta.guestCode,
              fullName: meta.fullName,
              familyName: meta.familyName,
              invitationUrl: meta.url,
              qrPayload: meta.qrPayload,
              lang
            })
          }
        >
          {t("invite.downloadPdf")}
        </button>
      </div>
    </div>
  );
}
