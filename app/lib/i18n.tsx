"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import translations from "./translations.json";

export const LANGS = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "mr", label: "मराठी" },
  { code: "gu", label: "ગુજરાતી" },
  { code: "bn", label: "বাংলা" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ml", label: "മലയാളം" },
  { code: "pa", label: "ਪੰਜਾਬੀ" },
] as const;

const CODES: string[] = LANGS.map((l) => l.code);
const TR = translations as Record<string, string[]>;

type Ctx = {
  lang: string;
  setLang: (l: string) => void;
  /** Translated string for key, or the fallback (English) when missing. */
  t: (key: string, fallback?: string) => string;
};

const LangContext = createContext<Ctx>({
  lang: "en",
  setLang: () => {},
  t: (_k, fb) => fb ?? "",
});

const listeners = new Set<() => void>();
function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}
function getSnapshot() {
  try {
    const saved = localStorage.getItem("cs_lang");
    return saved && CODES.indexOf(saved) > 0 ? saved : "en";
  } catch {
    return "en";
  }
}
const getServerSnapshot = () => "en";

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Server HTML is always English; the saved language applies right after hydration.
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: string) => {
    try {
      localStorage.setItem("cs_lang", l);
    } catch {}
    listeners.forEach((cb) => cb());
  }, []);

  const t = useCallback(
    (key: string, fallback?: string) => {
      const i = CODES.indexOf(lang);
      const row = TR[key];
      if (row && i > 0 && row[i]) return row[i];
      return fallback ?? (row && row[0]) ?? "";
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
