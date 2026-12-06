import { PHOTOS } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

/**
 * Scene 13 — the mirror of the bride scene, deliberately different: the
 * image is wiped in horizontally and sits on the right.
 */
export function Groom() {
  const { t, pick } = useI18n();

  return (
    <section className="scene" id="groom">
      <div className="wrap editorial flip">
        <div className="ed-media" data-anim="wipe">
          <PhotoFrame {...PHOTOS.groom} />
        </div>
        <div data-anim="left" data-delay="1">
          <p className="ed-label">{t("groom.label")}</p>
          <h2 className="ed-name">
            {pick(WEDDING.groom.firstEn, WEDDING.groom.firstMr)}
            <span className="ed-sur">{pick("Landge", "लांडगे")}</span>
          </h2>
          <div className="gold-line" />
          <p className="body" style={{ marginInline: 0 }}>
            {t("groom.text")}
          </p>
        </div>
      </div>
    </section>
  );
}
