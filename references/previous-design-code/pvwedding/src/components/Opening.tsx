import { useEffect, useRef, useState } from "react";
import sacredImage from "@/assets/sacred.png";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { prefersReducedMotion } from "@/lib/utils";
import { Dust } from "./Dust";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface Props {
  /** True once the loader has finished. */
  start: boolean;
  onEnter: () => void;
}

/**
 * Scenes 01–06. Darkness, then a single auspicious visual, then light, then
 * the names. The sacred image is rendered here and nowhere else in the app.
 *
 * Timings are a hold-and-release rhythm rather than a constant drip: the
 * blessing is given room before the invitation copy starts.
 */
export function Opening({ start, onEnter }: Props) {
  const { t, pick } = useI18n();
  const [lit, setLit] = useState(false);
  const [sacredIn, setSacredIn] = useState(false);
  const [sacredOut, setSacredOut] = useState(false);
  const [step, setStep] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (!start) return;
    const reduced = prefersReducedMotion();
    const at = (ms: number, fn: () => void) => {
      timers.current.push(window.setTimeout(fn, reduced ? Math.min(ms, 200) : ms));
    };

    at(600, () => setLit(true));
    at(1300, () => setSacredIn(true));
    // hold the blessing on screen, then let it withdraw
    at(6600, () => setSacredOut(true));

    const base = reduced ? 60 : 640;
    for (let i = 1; i <= 7; i += 1) {
      at(7600 + i * base, () => setStep(i));
    }

    return () => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, [start]);

  const enter = () => {
    setLeaving(true);
    window.setTimeout(() => setGone(true), prefersReducedMotion() ? 120 : 1600);
    onEnter();
  };

  const revealClass = (n: number) => `reveal${step >= n ? " in" : ""}`;
  const sacredClass = ["sacred", sacredIn ? "in" : "", sacredOut ? "out" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={["opening", lit ? "lit" : "", leaving ? "leaving" : "", gone ? "gone" : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="wash" />
      <Dust count={26} />
      <div className="vignette" />

      <div className="open-stage">
        <div className={sacredClass}>
          <div className="rays" />
          <div className="halo" />
          <img src={sacredImage} alt="Auspicious opening blessing" />
        </div>

        <div className={`orn ${revealClass(1)}`} aria-hidden="true">
          <div className="rule" />
          <svg viewBox="0 0 24 24">
            <path d="M12 2l2.6 6.6L21 11l-6.4 2.4L12 20l-2.6-6.6L3 11l6.4-2.4z" />
          </svg>
          <div className="rule" />
        </div>

        <p className={`open-title ${revealClass(2)}`}>{t("opening.title")}</p>

        <div className={`open-names ${revealClass(3)}`}>
          {pick(WEDDING.bride.firstEn.toUpperCase(), WEDDING.bride.firstMr)}
          <em className="open-amp">&amp;</em>
          {pick(WEDDING.groom.firstEn.toUpperCase(), WEDDING.groom.firstMr)}
        </div>

        <p className={`open-date ${revealClass(4)}`}>
          {pick(WEDDING.date.longEn, WEDDING.date.longMr)}
        </p>

        <div className={`seal ${revealClass(5)}`} aria-hidden="true">
          <svg viewBox="0 0 74 74">
            <circle className="ring" cx="37" cy="37" r="33" />
            <circle className="ring2" cx="37" cy="37" r="28" />
          </svg>
          <b>{WEDDING.monogram}</b>
        </div>

        <LanguageSwitcher className={`lang ${revealClass(6)}`} style={{ marginTop: 4 }} />

        <button type="button" className={`enter-btn ${revealClass(7)}`} onClick={enter}>
          <span>{t("opening.enter")}</span>
        </button>
      </div>
    </div>
  );
}
