import { useEffect, useRef, useState } from "react";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { useScratchReveal } from "@/hooks/useScratchReveal";
import { graphemes } from "@/lib/utils";

/**
 * Scene 11 — the signature interaction. The date is genuinely hidden until
 * the guest clears the surface; the button beside it is the accessible
 * equivalent, not a shortcut that undermines the moment.
 */
export function DateReveal() {
  const { t, isMr, pick } = useI18n();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstRef = useRef<HTMLCanvasElement | null>(null);
  const [sweeping, setSweeping] = useState(false);

  const { percent, done, revealNow, reset } = useScratchReveal({
    stageRef,
    canvasRef,
    burstRef,
    label: t("date.canvasLabel"),
    hint: t("date.canvasHint"),
    isMr,
    threshold: 0.72,
    onReveal: () => setSweeping(true)
  });

  useEffect(() => {
    if (!sweeping) return;
    const id = window.setTimeout(() => setSweeping(false), 1600);
    return () => window.clearTimeout(id);
  }, [sweeping]);

  const month = pick(WEDDING.date.monthEn, WEDDING.date.monthMr);
  const letters = graphemes(month, isMr ? "mr" : "en");

  return (
    <section className="scene date-scene" id="date">
      <div className="narrow center">
        <p className="kicker" data-anim>
          {t("date.kicker")}
        </p>
        <h2 className="scene-title" data-anim data-delay="1">
          {t("date.title")}
        </h2>

        <div className="scratch-stage" ref={stageRef}>
          <div className={`date-under${done ? " revealed" : ""}`}>
            <span className="d-day">{pick(WEDDING.date.dayEn, WEDDING.date.dayMr)}</span>
            <span className="d-month" aria-hidden="true">
              {letters.map((ch, i) => (
                <span key={`${ch}-${i}`} style={{ animationDelay: `${0.45 + i * 0.075}s` }}>
                  {ch}
                </span>
              ))}
            </span>
            <span className="d-year">{pick(WEDDING.date.yearEn, WEDDING.date.yearMr)}</span>
            <span className="date-glow" />
            <span className="date-ring" />
            <span className="sr-only">{pick(WEDDING.date.longEn, WEDDING.date.longMr)}</span>
          </div>

          <canvas className="burst-canvas" ref={burstRef} aria-hidden="true" />
          <canvas
            className={`scratch-canvas${done ? " gone" : ""}`}
            ref={canvasRef}
            role="img"
            aria-label={t("date.a11y")}
          />

          <div className={`sweep${sweeping ? " go" : ""}`} aria-hidden="true">
            <i />
          </div>
        </div>

        <div className="scratch-meta">
          <div className="meter" aria-hidden="true">
            <i style={{ width: `${Math.round(percent * 100)}%` }} />
          </div>
          {done ? (
            <button type="button" className="ghost-btn" onClick={reset}>
              {t("date.again")}
            </button>
          ) : (
            <button type="button" className="ghost-btn" onClick={revealNow}>
              {t("date.reveal")}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
