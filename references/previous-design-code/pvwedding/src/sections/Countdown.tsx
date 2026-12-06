import { useEffect, useRef, useState } from "react";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { useCountdown } from "@/hooks/useCountdown";

/** A digit that lifts and settles whenever it changes. */
function Unit({ value, label }: { value: string; label: string }) {
  const [shown, setShown] = useState(value);
  const [ticking, setTicking] = useState(false);
  const prev = useRef(value);

  useEffect(() => {
    if (value === prev.current) return;
    prev.current = value;
    setTicking(true);
    const id = window.setTimeout(() => {
      setShown(value);
      setTicking(false);
    }, 180);
    return () => window.clearTimeout(id);
  }, [value]);

  return (
    <div className="unit">
      <span className={`num${ticking ? " tick" : ""}`}>{shown}</span>
      <span className="lbl">{label}</span>
    </div>
  );
}

/** Scene 22 */
export function Countdown() {
  const { t } = useI18n();
  const r = useCountdown(WEDDING.date.iso);

  return (
    <section className="scene" id="countdown">
      <div className="narrow center">
        <p className="kicker" data-anim>
          {t("countdown.kicker")}
        </p>
        <h2 className="scene-title" data-anim data-delay="1">
          {t("countdown.title")}
        </h2>
        <div className="cd" data-anim data-delay="2">
          <Unit value={r.days} label={t("countdown.days")} />
          <Unit value={r.hours} label={t("countdown.hours")} />
          <Unit value={r.minutes} label={t("countdown.minutes")} />
          <Unit value={r.seconds} label={t("countdown.seconds")} />
        </div>
      </div>
    </section>
  );
}
