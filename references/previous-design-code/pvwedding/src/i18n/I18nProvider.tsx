import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import en from "./en.json";
import mr from "./mr.json";

export type Lang = "en" | "mr";

type Dict = Record<string, string>;
const DICTS: Record<Lang, Dict> = { en: en as Dict, mr: mr as Dict };

const STORAGE_KEY = "pv-lang";

interface I18nValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Translate a key. Falls back to English, then to the key itself. */
  t: (key: string) => string;
  /** Pick between two already-written strings (used for data, not UI chrome). */
  pick: (enText: string, mrText: string) => string;
  isMr: boolean;
}

const I18nContext = createContext<I18nValue | null>(null);

function readStored(): Lang {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (v === "en" || v === "mr") return v;
  } catch {
    /* private mode — fall through to default */
  }
  return "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStored);

  useEffect(() => {
    document.body.classList.toggle("lang-mr", lang === "mr");
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const t = useCallback(
    (key: string) => DICTS[lang][key] ?? DICTS.en[key] ?? key,
    [lang]
  );

  const pick = useCallback(
    (enText: string, mrText: string) => (lang === "mr" ? mrText || enText : enText),
    [lang]
  );

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t, pick, isMr: lang === "mr" }),
    [lang, setLang, t, pick]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  return ctx;
}
