"use client";

import { useLang } from "../lib/i18n";

export default function BackToTop() {
  const { t } = useLang();
  return (
    <button type="button" className="totop" aria-label={t("Back to top", "Back to top")} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" /></svg>
    </button>
  );
}
