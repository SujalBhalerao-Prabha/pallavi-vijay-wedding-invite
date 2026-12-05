import { SCHEDULE } from "@/data/config";
import { EVENT_SCENES } from "@/data/events";
import { useI18n } from "@/i18n/I18nProvider";
import { EventSceneBlock } from "./EventScene";

/**
 * Scenes 16–20. Five ceremonies, each with the photograph the family
 * supplied for it and nothing else. The order is the order of the week.
 */
export function EventJourney() {
  const { t } = useI18n();

  return (
    <div>
      <section className="scene" style={{ paddingBottom: 0 }}>
        <div className="narrow center">
          <p className="kicker" data-anim>
            {t("events.kicker")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("events.title")}
          </h2>
        </div>
      </section>

      {EVENT_SCENES.map((scene, i) => (
        <EventSceneBlock
          key={scene.key}
          scene={scene}
          schedule={SCHEDULE[scene.key]}
          index={i}
        />
      ))}
    </div>
  );
}
