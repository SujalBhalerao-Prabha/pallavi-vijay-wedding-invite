import { PHOTOS } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

/** Scene 14 — the two portraits resolve into one wide frame. */
export function Together() {
  const { pick } = useI18n();

  return (
    <section className="scene" id="together">
      <div className="wrap center">
        <PhotoFrame
          {...PHOTOS.together}
          className="g-wide"
          anim="mask"
          style={{ aspectRatio: "21 / 9" }}
        />
        <h2
          className="scene-title"
          data-anim
          data-delay="2"
          style={{ marginTop: "clamp(34px, 6vw, 60px)" }}
        >
          {pick(WEDDING.bride.firstEn.toUpperCase(), WEDDING.bride.firstMr)}
          <em
            style={{
              fontFamily: "var(--editorial)",
              fontStyle: "italic",
              color: "var(--gold-light)",
              display: "block",
              fontSize: "0.6em"
            }}
          >
            &amp;
          </em>
          {pick(WEDDING.groom.firstEn.toUpperCase(), WEDDING.groom.firstMr)}
        </h2>
        <p className="hero-date" data-anim data-delay="3" style={{ marginTop: 22 }}>
          {pick(WEDDING.date.longEn, WEDDING.date.longMr)}
        </p>
      </div>
    </section>
  );
}
