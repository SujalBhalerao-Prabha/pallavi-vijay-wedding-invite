import { PHOTOS } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

/** Scene 08 — two visual worlds, side by side, converging as you scroll. */
export function TwoFamilies() {
  const { t, pick } = useI18n();

  return (
    <section className="scene" id="story">
      <div className="wrap">
        <div className="center">
          <p className="kicker" data-anim>
            {t("scene.one")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("families.title")}
          </h2>
          <p className="sub" data-anim data-delay="2">
            {t("families.sub")}
          </p>
        </div>

        <div className="families-two">
          <div className="family-side" data-anim="left">
            <PhotoFrame {...PHOTOS.familyBride} />
            <div className="who">
              {pick(WEDDING.bride.familyEn, WEDDING.bride.familyMr)}
            </div>
            <div className="rel">{t("families.brideSide")}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
