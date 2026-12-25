"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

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
type Dict = Record<string, string>;

// One file per language, so a visitor downloads only the one they choose.
const LOAD: Record<string, () => Promise<{ default: Dict }>> = {
  hi: () => import("./tr/hi.json"),
  mr: () => import("./tr/mr.json"),
  gu: () => import("./tr/gu.json"),
  bn: () => import("./tr/bn.json"),
  ta: () => import("./tr/ta.json"),
  te: () => import("./tr/te.json"),
  kn: () => import("./tr/kn.json"),
  ml: () => import("./tr/ml.json"),
  pa: () => import("./tr/pa.json"),
};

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

  const [dict, setDict] = useState<{ lang: string; words: Dict }>({ lang: "en", words: {} });
  const words = dict.lang === lang ? dict.words : undefined;

  // The page stays in English until the chosen language has loaded.
  useEffect(() => {
    if (lang === "en") {
      document.documentElement.lang = "en";
      return;
    }
    let current = true;
    LOAD[lang]().then((m) => {
      if (!current) return;
      document.documentElement.lang = lang;
      setDict({ lang, words: m.default });
    }, () => {});
    return () => {
      current = false;
    };
  }, [lang]);

  const setLang = useCallback((l: string) => {
    try {
      localStorage.setItem("cs_lang", l);
    } catch {}
    listeners.forEach((cb) => cb());
  }, []);

  const t = useCallback((key: string, fallback = "") => words?.[key] || fallback, [words]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
