import { useI18n } from "@/i18n/I18nProvider";

interface Props {
  className?: string;
  style?: React.CSSProperties;
}

export function LanguageSwitcher({ className = "lang", style }: Props) {
  const { lang, setLang } = useI18n();
  return (
    <div className={className} role="group" aria-label="Language / भाषा" style={style}>
      <button type="button" onClick={() => setLang("en")} aria-pressed={lang === "en"}>
        EN
      </button>
      <button type="button" onClick={() => setLang("mr")} aria-pressed={lang === "mr"}>
        मराठी
      </button>
    </div>
  );
}
