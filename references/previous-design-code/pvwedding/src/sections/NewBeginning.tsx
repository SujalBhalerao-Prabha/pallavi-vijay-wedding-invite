import { useI18n } from "@/i18n/I18nProvider";

/** Scene 10 — the only place the couple speaks in their own voice. */
export function NewBeginning() {
  const { t } = useI18n();

  return (
    <section className="scene" id="beginning">
      <div className="narrow center">
        <p className="kicker" data-anim>
          {t("scene.three")}
        </p>
        <h2 className="scene-title" data-anim data-delay="1">
          {t("beginning.title")}
        </h2>
        <div className="rule rule-sm" data-anim data-delay="2" style={{ margin: "32px auto" }} />
        <p className="body" data-anim data-delay="3">
          {t("beginning.line1")}
        </p>
        <p className="body" data-anim data-delay="4" style={{ marginTop: 24 }}>
          {t("beginning.line2")}
        </p>
      </div>
    </section>
  );
}
