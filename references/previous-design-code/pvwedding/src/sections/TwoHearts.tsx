import { PHOTOS } from "@/data/config";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

/** Scene 09 — two full-height images drawn toward one another. */
export function TwoHearts() {
  const { t } = useI18n();

  return (
    <section className="scene" id="hearts">
      <div className="wrap">
        <div className="center" style={{ marginBottom: "clamp(30px, 6vw, 60px)" }}>
          <p className="kicker" data-anim>
            {t("scene.two")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("hearts.title")}
          </h2>
        </div>

        <div className="split">
          <PhotoFrame {...PHOTOS.brideHalf} anim="left" />
          <div className="joiner" data-anim data-delay="2">
            <span className="vline" />
            <span className="amp">&amp;</span>
            <span className="vline" />
          </div>
          <PhotoFrame {...PHOTOS.groomHalf} anim="right" delay={1} />
        </div>
      </div>
    </section>
  );
}
