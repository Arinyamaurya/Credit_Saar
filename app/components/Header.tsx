"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { COURSE_PATH, PLAY_URL } from "../lib/data";
import { LANGS, useLang } from "../lib/i18n";
import T from "./T";

const NAV = [
  { href: "/", key: "n_home", label: "Home" },
  { href: "/about", key: "n_about", label: "About" },
  { href: COURSE_PATH, key: "n_learn", label: "Learning Path" },
  { href: "/contact", key: "n_contact", label: "Contact" },
];

// The legal pages stay in English until translations of them have been reviewed.
const ENGLISH_ONLY = ["/privacy", "/terms", "/refund-policy", "/disclaimer"];

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLang();
  // Menu is open only for the page it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  const isOn = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const showNote = lang !== "en" && ENGLISH_ONLY.includes(pathname);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Next.js keeps the scroll position when a link points to the page already open, so go to the top ourselves.
  useEffect(() => {
    const toTop = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target || a.hash || a.origin !== location.origin || a.pathname !== location.pathname) return;
      setOpenAt(null);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    document.addEventListener("click", toTop);
    return () => document.removeEventListener("click", toTop);
  }, []);

  const currentLangLabel = LANGS.find((l) => l.code === lang)?.label || "English";

  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <Link className="logo" href="/" aria-label="CreditSaar home">
            <img src="/logo-icon.png" alt="" width={101} height={48} />
            <span>
              <span className="logo-text">
                Credit<span className="accent">Saar</span>
              </span>
              <small className="logo-tag"><T>Credit education for better decisions</T></small>
            </span>
          </Link>
          <nav className={`main${open ? " open" : ""}`} id="mainnav" aria-label="Main">
            <div className="navlinks">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : undefined}>
                  <T k={n.key}>{n.label}</T>
                </Link>
              ))}
              <a className="navapp" href={PLAY_URL} target="_blank" rel="noopener" onClick={() => setOpenAt(null)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16" /></svg>
                <T>Download the app</T>
              </a>
            </div>
            <div className={`lang-dropdown${langOpen ? " open" : ""}`} ref={langRef}>
              <button
                type="button"
                className="lang-trigger"
                aria-haspopup="listbox"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((prev) => !prev)}
              >
                <svg className="globe-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                <span>{currentLangLabel}</span>
                <svg className="chevron-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {langOpen && (
                <ul className="lang-menu" role="listbox" aria-label="Select Language">
                  {LANGS.map((l) => {
                    const active = l.code === lang;
                    return (
                      <li key={l.code} role="option" aria-selected={active}>
                        <button
                          type="button"
                          className={`lang-option${active ? " active" : ""}`}
                          onClick={() => {
                            setLang(l.code);
                            setLangOpen(false);
                          }}
                        >
                          <span>{l.label}</span>
                          {active && (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </nav>
          <a className="getapp" href={PLAY_URL} target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16" /></svg>
            <T>Get the app</T>
          </a>
          <button
            className="burger"
            aria-label={t("menu", "Menu")}
            aria-expanded={open}
            aria-controls="mainnav"
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </svg>
          </button>
        </div>
      </header>
      <div className="langnote" hidden={!showNote} role="status">
        {showNote ? t("note") : null}
      </div>
    </>
  );
}
