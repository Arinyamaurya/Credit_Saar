"use client";

import type { ReactNode } from "react";
import { useLang } from "../lib/i18n";

/** Renders the translation for `k` in the chosen language, else the English children. */
export default function T({ k, children }: { k: string; children: ReactNode }) {
  const { lang, t } = useLang();
  if (lang === "en") return <>{children}</>;
  const tr = t(k, "");
  return <>{tr || children}</>;
}
