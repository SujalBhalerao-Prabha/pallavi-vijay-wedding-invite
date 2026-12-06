import { VENUE } from "@/data/config";
import { useI18n } from "@/i18n/I18nProvider";

/** Scene 21 — honest about what is not decided yet. */
export function Venue() {
  const { t, pick } = useI18n();
  const name = pick(VENUE.nameEn, VENUE.nameMr);
  const address = pick(VENUE.addressEn, VENUE.addressMr);
  const known = Boolean(name || address);

  return (
    <section className="scene" id="venue">
      <div className="narrow center">
        <p className="kicker" data-anim>
          {t("venue.kicker")}
        </p>
        <h2 className="scene-title" data-anim data-delay="1">
          {t("venue.title")}
        </h2>
        <div className="rule rule-sm" data-anim data-delay="2" style={{ margin: "30px auto" }} />

        <div data-anim data-delay="3">
          {!known ? (
            <p className="body">{t("venue.tba")}</p>
          ) : (
            <>
              {name ? (
                <h3
                  className="sub"
                  style={{
                    fontStyle: "normal",
                    fontFamily: "var(--serif)",
                    letterSpacing: ".16em",
                    color: "var(--ivory-bright)"
                  }}
                >
                  {name}
                </h3>
              ) : null}
              {address ? (
                <p className="body" style={{ marginTop: 18 }}>
                  {address}
                </p>
              ) : null}
              {VENUE.mapUrl ? (
                <div className="linkrow" style={{ marginTop: 26 }}>
                  <a
                    className="gold-btn"
                    href={VENUE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("venue.directions")}
                  </a>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
