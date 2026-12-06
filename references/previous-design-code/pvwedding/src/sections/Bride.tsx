import { PHOTOS } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

/** Scene 12 — editorial portrait, image on the left, copy rising on the right. */
export function Bride() {
  const { t, pick } = useI18n();

  return (
    <section className="scene" id="bride">
      <div className="wrap editorial">
        <div className="ed-media" data-anim="mask">
          <PhotoFrame {...PHOTOS.bride} />
        </div>
        <div data-anim="right" data-delay="1">
          <p className="ed-label">{t("bride.label")}</p>
          <h2 className="ed-name">
            {pick(WEDDING.bride.firstEn, WEDDING.bride.firstMr)}
            <span className="ed-sur">
              {pick("Babanrao Gadale", "बबनराव गडाळे")}
            </span>
          </h2>
          <div className="gold-line" />
          <p className="body" style={{ marginInline: 0 }}>
            {t("bride.text")}
          </p>
        </div>
      </div>
    </section>
  );
}
