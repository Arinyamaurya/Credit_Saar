"use client";

import type { ReactNode } from "react";
import { useLang } from "../lib/i18n";

/** Shows its English text in the chosen language. Translations are looked up by `k`, or by the text itself. */
export default function T({ k, children }: { k?: string; children: ReactNode }) {
  const { t } = useLang();
  const key = k ?? (typeof children === "string" ? children : undefined);
  return <>{(key && t(key)) || children}</>;
}
