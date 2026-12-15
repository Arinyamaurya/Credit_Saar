import Link from "next/link";
import type { ReactNode } from "react";

export function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 2.5v19l10.5-9.5z" fill="#00d2ff" />
      <path d="M4 2.5l10.5 9.5 3.4-3.1L6 2.2c-.7-.4-1.5-.2-2 .3z" fill="#34a853" />
      <path d="M4 21.5c.5.5 1.3.7 2 .3l11.9-6.7-3.4-3.1z" fill="#ea4335" />
      <path d="M17.9 15.1l3-1.7c.8-.5.8-1.7 0-2.2l-3-1.7-3.5 2.5z" fill="#fbbc04" />
    </svg>
  );
}

export function PlayBadge({ label = "Get it on Google Play" }: { label?: string }) {
  return (
    <a
      className="play"
      href="https://play.google.com/store"
      target="_blank"
      rel="noopener"
      aria-label={label}
    >
      <PlayIcon />
      <span>
        <small>Get it on</small>
        <b>Google Play</b>
      </span>
    </a>
  );
}

export function CheckIcon({ strokeWidth = 3 }: { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Faq({ q, children, open }: { q: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="q" open={open}>
      <summary>{q}</summary>
      <div>
        <p>{children}</p>
      </div>
    </details>
  );
}

export function PageHead({ kicker, title, lead }: { kicker: ReactNode; title: ReactNode; lead?: ReactNode }) {
  return (
    <div className="wrap ph">
      <span className="kicker">{kicker}</span>
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export { Link };
