import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { copyToClipboard, openWhatsApp } from "@/lib/utils";

/** Scene 28 */
export function Share() {
  const { t } = useI18n();
  const [note, setNote] = useState("");
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator !== "undefined" && Boolean(navigator.share));
  }, []);

  const url = typeof window !== "undefined" ? window.location.origin + window.location.pathname : "";
  const text = t("share.text");

  return (
    <section className="scene" id="share">
      <div className="narrow center">
        <p className="kicker" data-anim>
          {t("share.kicker")}
        </p>
        <h2 className="scene-title" data-anim data-delay="1">
          {t("share.title")}
        </h2>

        <div className="linkrow" data-anim data-delay="2" style={{ marginTop: 34 }}>
          <button type="button" className="ghost-btn" onClick={() => openWhatsApp("", `${text}\n${url}`)}>
            WhatsApp
          </button>
          <button
            type="button"
            className="ghost-btn"
            onClick={async () => {
              const ok = await copyToClipboard(url);
              if (ok) setNote(t("share.copied"));
            }}
          >
            {t("share.copy")}
          </button>
          {canShare ? (
            <button
              type="button"
              className="ghost-btn"
              onClick={() => {
                void navigator.share({ title: "Pallavi & Vijay", text, url }).catch(() => undefined);
              }}
            >
              {t("share.native")}
            </button>
          ) : null}
        </div>

        <p className="note good" aria-live="polite">
          {note}
        </p>
      </div>
    </section>
  );
}
