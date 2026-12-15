"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { LANGS, useLang } from "../lib/i18n";
import T from "./T";

const NAV = [
  { href: "/", key: "n_home", label: "Home" },
  { href: "/programs", key: "n_prog", label: "Program" },
  { href: "/get-app", key: "n_app", label: "Android App" },
  { href: "/blog", key: "n_ins", label: "Insights" },
  { href: "/about", key: "n_about", label: "About" },
  { href: "/contact", key: "n_contact", label: "Contact" },
];

// Pages that are fully translated; the rest show a "partly translated" note.
const TRANSLATED = ["/", "/enroll", "/contact"];

export default function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLang();
  // Menu is open only for the page it was opened on, so navigating closes it.
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === pathname;

  const isOn = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
  const showNote = lang !== "en" && !TRANSLATED.includes(pathname);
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
  const currentLangLabel = LANGS.find((l) => l.code === lang)?.label || "English";

  return (
    <>
      <header className="top">
        <div className="wrap bar">
          <Link className="logo" href="/" aria-label="Credit Saar home">
            <img src="/logo-icon.png" alt="" width={44} height={32} />
            <span className="logo-text">
              Credit <span className="accent">Saar</span>
            </span>
          </Link>
          <button
            className="burger"
            aria-expanded={open}
            aria-controls="mainnav"
            onClick={() => setOpenAt(open ? null : pathname)}
          >
            <T k="menu">Menu</T>
          </button>
          <nav className={`main${open ? " open" : ""}`} id="mainnav" aria-label="Main">
            <div className="navlinks">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className={isOn(n.href) ? "on" : undefined}>
                  <T k={n.key}>{n.label}</T>
                </Link>
              ))}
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
            <Link className="btn primary" href="/enroll">
              <T k="n_enroll">Enroll Now</T>
            </Link>
          </nav>
        </div>
      </header>
      <div className="langnote" hidden={!showNote} role="status">
        {showNote ? t("note") : null}
      </div>
    </>
  );
}
