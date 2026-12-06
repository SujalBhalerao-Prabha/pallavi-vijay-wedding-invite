import { ELDER_PHOTOS } from "@/data/config";
import { ELDERS } from "@/data/family";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

/** Scene 15 — the four elders, named in order of seniority. */
export function Blessings() {
  const { t, pick } = useI18n();

  return (
    <section className="scene" id="blessings">
      <div className="wrap center">
        <p className="kicker" data-anim>
          {t("blessings.kicker")}
        </p>
        <h2 className="scene-title" data-anim data-delay="1">
          {t("blessings.title")}
        </h2>

        <div className="elders">
          {ELDERS.map((elder, i) => (
            <div
              className="elder"
              key={elder.key}
              data-anim
              data-delay={Math.min(i + 1, 6)}
            >
              <PhotoFrame
                {...(ELDER_PHOTOS[elder.key] ?? { src: "" })}
                alt={pick(elder.en, elder.mr)}
              />
              <div className="n">{pick(elder.en, elder.mr)}</div>
              <div className="r">{pick(elder.roleEn, elder.roleMr)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
