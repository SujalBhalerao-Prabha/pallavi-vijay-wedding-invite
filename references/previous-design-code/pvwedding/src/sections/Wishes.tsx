import { useState } from "react";
import { CONTACT } from "@/data/config";
import { useI18n } from "@/i18n/I18nProvider";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { clean, digitsOnly, openWhatsApp } from "@/lib/utils";
import { isName, isWish } from "@/lib/validation";
import type { Errors } from "@/lib/validation";

interface Wish {
  n: string;
  m: string;
}

/**
 * Scene 27. Wishes are kept on the guest's own device and handed to the
 * family over WhatsApp — the site is honest that it is not a shared wall.
 * Anything published publicly would need moderation, which is a server job.
 */
export function Wishes() {
  const { t } = useI18n();
  const [wishes, setWishes] = useLocalStorage<Wish[]>("pv-wishes", []);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const enabled = Boolean(CONTACT.whatsapp);

  const send = () => {
    const n = clean(name, 60);
    const m = clean(message, 400);

    const next: Errors = {};
    if (!isName(n)) next.name = t("err.name");
    if (!isWish(m)) next.message = t("err.wish");
    setErrors(next);
    if (Object.keys(next).length) return;

    setWishes([...wishes, { n, m }].slice(-40));
    setName("");
    setMessage("");

    if (enabled) {
      openWhatsApp(digitsOnly(CONTACT.whatsapp), `${t("wishes.subject")}\n${n}:\n${m}`);
    }
  };

  return (
    <section className="scene" id="wishes">
      <div className="narrow">
        <div className="center" style={{ marginBottom: "clamp(24px, 5vw, 40px)" }}>
          <p className="kicker" data-anim>
            {t("wishes.kicker")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("wishes.title")}
          </h2>
        </div>

        <div className="panel" data-anim data-delay="2">
          <div className="field">
            <label htmlFor="w-name">{t("rsvp.yourName")}</label>
            <input id="w-name" value={name} onChange={(e) => setName(e.target.value)} />
            <span className="err">{errors.name}</span>
          </div>

          <div className="field">
            <label htmlFor="w-msg">{t("wishes.yourWish")}</label>
            <textarea
              id="w-msg"
              maxLength={400}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <span className="err">{errors.message}</span>
          </div>

          <button type="button" className="gold-btn" onClick={send}>
            {t("wishes.send")}
          </button>

          <p className="note">{enabled ? t("wishes.savedAndSent") : t("wishes.savedOnly")}</p>
        </div>

        <div style={{ marginTop: 34 }}>
          {wishes.length === 0 ? (
            <p className="note" style={{ textAlign: "center" }}>
              {t("wishes.empty")}
            </p>
          ) : (
            [...wishes].reverse().map((w, i) => (
              <div className="wish" key={`${w.n}-${i}`}>
                <div className="wn">{w.n}</div>
                <p className="wm">{w.m}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
