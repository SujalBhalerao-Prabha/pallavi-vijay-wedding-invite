import { useMemo, useRef } from "react";
import type { EventScene as SceneData } from "@/data/events";
import type { ScheduleEntry } from "@/data/config";
import { useI18n } from "@/i18n/I18nProvider";
import { useParallax } from "@/hooks/useParallax";
import { calendarUrl, downloadIcsFile } from "@/lib/calendar";
import { prefersReducedMotion } from "@/lib/utils";

interface Props {
  scene: SceneData;
  schedule: ScheduleEntry;
  index: number;
}

/** Marigold petals (Haldi) and rose petals (Vivah). */
function Petals({ tint }: { tint: string }) {
  const petals = useMemo(() => {
    if (prefersReducedMotion()) return [];
    return Array.from({ length: 22 }, (_, i) => {
      const w = 5 + Math.random() * 8;
      return {
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          width: `${w}px`,
          height: `${w * 0.75}px`,
          background: tint,
          animationDuration: `${9 + Math.random() * 11}s`,
          animationDelay: `${-Math.random() * 18}s`,
          ["--dx" as string]: `${Math.random() * 120 - 60}px`
        } as React.CSSProperties
      };
    });
  }, [tint]);

  return (
    <div className="ev-layer" aria-hidden="true">
      {petals.map((p) => (
        <i key={p.id} className="petal" style={p.style} />
      ))}
    </div>
  );
}

/** Hanging lanterns breathing out of sync (Mehndi). */
function Lanterns() {
  const lamps = useMemo(() => {
    if (prefersReducedMotion()) return [];
    return Array.from({ length: 10 }, (_, i) => {
      const size = 60 + Math.random() * 110;
      return {
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 55}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${-Math.random() * 6}s`,
          ["--dur" as string]: `${5 + Math.random() * 5}s`
        } as React.CSSProperties
      };
    });
  }, []);

  return (
    <div className="ev-layer" aria-hidden="true">
      {lamps.map((l) => (
        <i key={l.id} className="lantern" style={l.style} />
      ))}
    </div>
  );
}

/** Two stage beams panning across the dance floor (Sangeet). */
function StageLights() {
  if (prefersReducedMotion()) return null;
  return (
    <div className="ev-layer" aria-hidden="true">
      <div className="stage-sweep">
        <i style={{ ["--dur" as string]: "7s" } as React.CSSProperties} />
        <i style={{ ["--dur" as string]: "11s", animationDelay: "-3s" } as React.CSSProperties} />
      </div>
    </div>
  );
}

/** Chandelier bokeh drifting slowly (Reception). */
function Bokeh() {
  const orbs = useMemo(() => {
    if (prefersReducedMotion()) return [];
    return Array.from({ length: 14 }, (_, i) => {
      const size = 14 + Math.random() * 46;
      return {
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 70}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${-Math.random() * 12}s`,
          ["--dur" as string]: `${10 + Math.random() * 10}s`,
          ["--dx" as string]: `${Math.random() * 60 - 30}px`,
          ["--dy" as string]: `${-20 - Math.random() * 40}px`
        } as React.CSSProperties
      };
    });
  }, []);

  return (
    <div className="ev-layer" aria-hidden="true">
      {orbs.map((o) => (
        <i key={o.id} className="bokeh" style={o.style} />
      ))}
    </div>
  );
}

/** Slow rays and falling rose petals for the ceremony itself. */
function Divine() {
  if (prefersReducedMotion()) return <Petals tint="rgba(226,150,160,.75)" />;
  return (
    <>
      <div className="ev-layer" aria-hidden="true">
        <div className="divine-rays" />
      </div>
      <Petals tint="rgba(226,150,160,.75)" />
    </>
  );
}

function Atmosphere({ kind }: { kind: SceneData["atmosphere"] }) {
  switch (kind) {
    case "petals":
      return <Petals tint="rgba(255,205,70,.85)" />;
    case "lanterns":
      return <Lanterns />;
    case "stage":
      return <StageLights />;
    case "bokeh":
      return <Bokeh />;
    case "divine":
      return <Divine />;
    default:
      return null;
  }
}

/**
 * One ceremony, full-bleed. Includes dress code badge, Google Calendar link,
 * and downloadable .ICS calendar file.
 */
export function EventSceneBlock({ scene, schedule, index }: Props) {
  const { t, pick } = useI18n();
  const mediaRef = useRef<HTMLDivElement | null>(null);
  useParallax(mediaRef, 0.1);

  const title = pick(scene.titleEn, scene.titleMr);
  const cal = calendarUrl(scene.titleEn, schedule.date || "10 February 2027", schedule.time, schedule.venue);

  return (
    <>
      <section
        className={`event-scene ev-${scene.key} align-${scene.align}`}
        id={index === 0 ? "events" : undefined}
        data-scene
        aria-labelledby={`ev-${scene.key}-title`}
      >
        <div className="event-media" ref={mediaRef}>
          <img
            src={scene.image}
            srcSet={`${scene.imageSmall} 480w, ${scene.image} 900w`}
            sizes="100vw"
            alt={`${scene.titleEn} celebration`}
            loading="lazy"
            decoding="async"
            style={{ ["--pos" as string]: scene.pos } as React.CSSProperties}
          />
        </div>
        <div className="event-tint" />
        <div className="event-shade" />
        <Atmosphere kind={scene.atmosphere} />

        <div className="event-inner">
          <div className="event-copy">
            <p className="event-index">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="event-title" id={`ev-${scene.key}-title`}>
              {scene.titleEn}
              <span className="event-native">{scene.titleMr}</span>
            </h2>
            <div className="event-hair" />
            <p className="event-lede">{pick(scene.ledeEn, scene.ledeMr)}</p>

            <div className="event-dresscode">
              <span>{t("events.dressCode")}:</span>
              <strong>{pick(scene.dressCodeEn, scene.dressCodeMr)}</strong>
            </div>

            <div className="event-meta">
              <span>{schedule.date || <em className="pending">{t("events.dateTba")}</em>}</span>
              <span>{schedule.time || <em className="pending">{t("events.timeTba")}</em>}</span>
              <span>{schedule.venue || <em className="pending">{t("events.venueTba")}</em>}</span>
            </div>

            <div className="event-acts">
              {schedule.mapUrl ? (
                <a
                  className="ghost-btn"
                  href={schedule.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("events.map")}
                </a>
              ) : null}
              {cal ? (
                <a className="ghost-btn" href={cal} target="_blank" rel="noopener noreferrer">
                  {t("events.calendar")}
                </a>
              ) : null}
              <button
                type="button"
                className="ghost-btn"
                onClick={() =>
                  downloadIcsFile(
                    scene.titleEn,
                    schedule.date || "10 February 2027",
                    schedule.time,
                    schedule.venue
                  )
                }
              >
                {t("events.ics")}
              </button>
            </div>
          </div>
        </div>

        <span className="sr-only">{title}</span>
      </section>

      {scene.bridge ? (
        <div className={`event-bridge bridge-${scene.bridge}`} aria-hidden="true" />
      ) : null}
    </>
  );
}
