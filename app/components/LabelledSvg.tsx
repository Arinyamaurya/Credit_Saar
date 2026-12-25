"use client";

import type { ReactNode } from "react";
import { useLang } from "../lib/i18n";

/** A drawing with a description for screen readers in the chosen language. */
export default function LabelledSvg({ label, children, ...rest }: { label: string; className: string; viewBox: string; children: ReactNode }) {
  const { t } = useLang();
  return <svg role="img" aria-label={t(label, label)} {...rest}>{children}</svg>;
}
