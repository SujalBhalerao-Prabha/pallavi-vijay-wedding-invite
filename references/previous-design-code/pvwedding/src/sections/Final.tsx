import { PHOTOS } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { Dust } from "@/components/Dust";
import { PhotoFrame } from "@/components/PhotoFrame";

/** Scenes 29–31 — thank you, then a slow fade to black. */
export function Final() {
  const { t, pick } = useI18n();

  return (
    <>
      <section className="scene final" id="final">
        <div style={{ position: "absolute", inset: 0, zIndex: 0, opacity: 0.35 }}>
          <PhotoFrame {...PHOTOS.final} quiet anim="zoom" style={{ width: "100%", height: "100%", border: 0 }} />
        </div>
        <Dust count={20} />

        <div className="narrow center" style={{ position: "relative", zIndex: 2 }}>
          <p className="kicker" data-anim>
            {t("final.kicker")}
          </p>
          <h2 className="scene-title" data-anim data-delay="1">
            {t("final.title")}
          </h2>
          <div
            className="rule rule-sm"
            data-anim
            data-delay="2"
            style={{ margin: "36px auto", width: 140 }}
          />
          <div
            className="hero-names"
            data-anim
            data-delay="3"
            style={{ fontSize: "clamp(1.9rem, 9vw, 4.4rem)" }}
          >
            {pick(WEDDING.bride.firstEn.toUpperCase(), WEDDING.bride.firstMr)}
            <em className="hero-amp">&amp;</em>
            {pick(WEDDING.groom.firstEn.toUpperCase(), WEDDING.groom.firstMr)}
          </div>
          <p className="hero-date" data-anim data-delay="4" style={{ marginTop: 22 }}>
            {pick(WEDDING.date.longEn, WEDDING.date.longMr)}
          </p>
        </div>

        <div className="fade-black" />
      </section>

      <footer className="site-footer">Pallavi &amp; Vijay &middot; 10.02.2027</footer>
    </>
  );
}
