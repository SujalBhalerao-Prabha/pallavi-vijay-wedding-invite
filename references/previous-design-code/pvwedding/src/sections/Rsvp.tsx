import { useState } from "react";
import { CONTACT } from "@/data/config";
import { EVENT_SCENES } from "@/data/events";
import { useI18n } from "@/i18n/I18nProvider";
import { submitRsvp } from "@/lib/api";
import { renderQrSvgMarkup } from "@/lib/qr";
import { clean, digitsOnly, openWhatsApp } from "@/lib/utils";
import { isEmail, isName, isPhone } from "@/lib/validation";
import type { Errors } from "@/lib/validation";

type Attendance = "yes" | "maybe" | "no";

/**
 * Scene 26 — Advanced RSVP system. Records attendance, accompanying guest count,
 * ceremony selection, dietary preferences, and couple message in the backend
 * registry (and optionally hands off to WhatsApp when CONTACT.whatsapp is set).
 */
export function Rsvp() {
  const { t, pick } = useI18n();
  const [name, setName] = useState("");
  const [family, setFamily] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [attendance, setAttendance] = useState<Attendance>("yes");
  const [guestsCount, setGuestsCount] = useState(2);
  const [dietary, setDietary] = useState("");
  const [chosen, setChosen] = useState<string[]>(["vivah"]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [note, setNote] = useState("");
  const [qrPass, setQrPass] = useState<{ guestCode: string; qrPayload: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const toggleEvent = (key: string) =>
    setChosen((c) => (c.includes(key) ? c.filter((k) => k !== key) : [...c, key]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();

    const n = clean(name, 60);
    const f = clean(family, 60);
    const w = clean(whatsapp, 24);
    const em = clean(email, 120);

    const next: Errors = {};
    if (!isName(n)) next.name = t("err.name");
    if (!isName(f)) next.family = t("err.family");
    if (!isPhone(w)) next.whatsapp = t("err.phone");
    if (!isEmail(em)) next.email = t("err.email");
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const res = await submitRsvp({
        guestName: n,
        familyName: f,
        whatsapp: digitsOnly(w),
        email: em || undefined,
        attendance,
        accompanyingGuests: attendance === "no" ? 0 : guestsCount,
        dietaryPreferences: clean(dietary, 120) || undefined,
        events: attendance === "no" ? [] : chosen,
        message: clean(message, 600) || undefined
      });

      if (res.guestCode && res.qrCodePayload) {
        setQrPass({ guestCode: res.guestCode, qrPayload: res.qrCodePayload });
      }
      setNote(res.status === "updated" ? t("rsvp.duplicate") : t("rsvp.savedBackend"));

      if (CONTACT.whatsapp) {
        const attendanceText = {
          yes: t("rsvp.yes"),
          maybe: t("rsvp.maybe"),
          no: t("rsvp.no")
        }[attendance];

        const eventNames = chosen
          .map((k) => EVENT_SCENES.find((s) => s.key === k))
          .filter(Boolean)
          .map((s) => pick(s!.titleEn, s!.titleMr))
          .join(", ");

        const body =
          `RSVP — Pallavi & Vijay\n` +
          `${t("rsvp.yourName")}: ${n} ${f}\n` +
          `WhatsApp: ${w}\n` +
          (em ? `Email: ${em}\n` : "") +
          `${t("rsvp.attending")} ${attendanceText} (${guestsCount})\n` +
          (dietary ? `${t("rsvp.dietary")}: ${dietary}\n` : "") +
          (eventNames ? `${t("rsvp.events")}: ${eventNames}\n` : "") +
          (message ? `\n${clean(message, 600)}` : "");

        openWhatsApp(digitsOnly(CONTACT.whatsapp), body);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="scene" id="rsvp">
      <div className="narrow">
        <div className="center" style={{ marginBottom: "clamp(26px, 5vw, 44px)" }}>
          <p className="kicker" data-anim>
            {t("rsvp.kicker")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("rsvp.title")}
          </h2>
        </div>

        <form className="panel palace-card" onSubmit={submit} data-anim data-delay="2" noValidate>
          <div className="field">
            <label htmlFor="r-name">{t("rsvp.yourName")}</label>
            <input id="r-name" value={name} onChange={(e) => setName(e.target.value)} />
            <span className="err">{errors.name}</span>
          </div>

          <div className="field">
            <label htmlFor="r-family">{t("invite.familyName")}</label>
            <input id="r-family" value={family} onChange={(e) => setFamily(e.target.value)} />
            <span className="err">{errors.family}</span>
          </div>

          <div className="field">
            <label htmlFor="r-wa">{t("invite.whatsapp")}</label>
            <input
              id="r-wa"
              value={whatsapp}
              inputMode="tel"
              placeholder="+91XXXXXXXXXX"
              onChange={(e) => setWhatsapp(e.target.value)}
            />
            <span className="err">{errors.whatsapp}</span>
          </div>

          <div className="field">
            <label htmlFor="r-email">{t("rsvp.email")}</label>
            <input
              id="r-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span className="err">{errors.email}</span>
          </div>

          <div className="field">
            <label htmlFor="r-att">{t("rsvp.attending")}</label>
            <select
              id="r-att"
              value={attendance}
              onChange={(e) => setAttendance(e.target.value as Attendance)}
            >
              <option value="yes">{t("rsvp.yes")}</option>
              <option value="maybe">{t("rsvp.maybe")}</option>
              <option value="no">{t("rsvp.no")}</option>
            </select>
          </div>

          {attendance !== "no" ? (
            <>
              <div className="field">
                <label htmlFor="r-count">{t("rsvp.guestsCount")}</label>
                <input
                  id="r-count"
                  type="number"
                  min={1}
                  max={25}
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Math.max(1, Math.min(25, Number(e.target.value) || 1)))}
                />
              </div>

              <div className="field">
                <label>{t("rsvp.events")}</label>
                <div className="chips">
                  {EVENT_SCENES.map((s) => (
                    <button
                      key={s.key}
                      type="button"
                      className="chip"
                      aria-pressed={chosen.includes(s.key)}
                      onClick={() => toggleEvent(s.key)}
                    >
                      {pick(s.titleEn, s.titleMr)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <label htmlFor="r-diet">{t("rsvp.dietary")}</label>
                <input
                  id="r-diet"
                  value={dietary}
                  placeholder={t("rsvp.dietaryPlaceholder")}
                  onChange={(e) => setDietary(e.target.value)}
                />
              </div>
            </>
          ) : null}

          <div className="field">
            <label htmlFor="r-msg">{t("rsvp.message")}</label>
            <textarea
              id="r-msg"
              maxLength={600}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className="gold-btn" disabled={busy}>
            {t("rsvp.send")}
          </button>

          {note ? (
            <p className="note good" aria-live="polite">
              {note}
            </p>
          ) : null}

          {qrPass ? (
            <div className="qr-pass-box">
              <div
                className="qr-svg-wrap"
                dangerouslySetInnerHTML={{
                  __html: renderQrSvgMarkup(qrPass.qrPayload, "#080706", "#F5F0E6")
                }}
              />
              <div className="kicker" style={{ fontSize: "0.52rem" }}>
                {t("invite.qrLabel")} · {qrPass.guestCode}
              </div>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
