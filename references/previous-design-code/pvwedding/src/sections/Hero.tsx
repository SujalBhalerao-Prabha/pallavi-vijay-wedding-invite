import { PHOTOS } from "@/data/config";
import { WEDDING } from "@/data/wedding";
import { useI18n } from "@/i18n/I18nProvider";
import { PhotoFrame } from "@/components/PhotoFrame";

interface Props {
  bgRef: React.RefObject<HTMLDivElement>;
}

/** Scene 07 — the wedding-film poster. */
export function Hero({ bgRef }: Props) {
  const { pick } = useI18n();

  return (
    <section className="scene hero" id="hero" data-scene>
      <div className="bg" ref={bgRef}>
        <PhotoFrame {...PHOTOS.hero} quiet priority anim="zoom" />
      </div>
      <div className="vignette" />

      <div className="hero-in">
        <h1 className="hero-names" data-anim data-delay="1">
          {pick(WEDDING.bride.firstEn.toUpperCase(), WEDDING.bride.firstMr)}
          <em className="hero-amp">&amp;</em>
          {pick(WEDDING.groom.firstEn.toUpperCase(), WEDDING.groom.firstMr)}
        </h1>
        <div
          className="rule rule-sm"
          data-anim
          data-delay="3"
          style={{ width: 120, marginTop: 24 }}
        />
        <p className="hero-date" data-anim data-delay="4">
          {pick(WEDDING.date.longEn, WEDDING.date.longMr)}
        </p>
      </div>

    </section>
  );
}
