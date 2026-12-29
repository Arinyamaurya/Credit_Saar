"use client";

import { useEffect, useState, type ReactNode } from "react";
import T from "./T";

// The parts of the dial, left to right. The dial turns by itself, so the notes must not give away a quiz answer.
const PARTS = [
  { label: "Credit score", note: "One number that sums up the rest of your credit report." },
  { label: "Payment history", note: "Shows which months were paid on time and which were late." },
  { label: "Credit card", note: "The share of your limit in use is called credit utilisation." },
  { label: "Personal loan", note: "Shows whether a loan is active, closed or settled." },
  { label: "Enquiries", note: "Shows when lenders checked your report." },
];

// `part` is where the dial turns once the question is answered.
const QUIZ = [
  { q: "Is a “settled” loan the same as a “closed” loan?", yes: false, part: 3, why: "“Settled” is not the same as “closed”. It usually means the lender accepted less than the full amount." },
  { q: "You paid one bill late last year. Can lenders still see it?", yes: true, part: 1, why: "Lenders can see the pattern of payments, not just the latest bill." },
  { q: "Can applying for a loan show up in your credit report?", yes: true, part: 4, why: "Applying for a loan or card can add an enquiry. Several close together may influence a lender’s decision." },
];

const TURN_MS = 2000;
const AFTER_TAP_MS = 8000; // time to read a part the visitor picked

const STEP = 180 / PARTS.length;
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [500 - r * Math.cos(a), 500 - r * Math.sin(a)].map((v) => +v.toFixed(1));
};
const wedge = (i: number) => {
  const from = i * STEP + (i ? 0.8 : 0);
  const to = (i + 1) * STEP - (i < PARTS.length - 1 ? 0.8 : 0);
  return `M${at(284, from)}A284 284 0 0 1 ${at(284, to)}L${at(490, to)}A490 490 0 0 0 ${at(490, from)}Z`;
};

/** Home hero: a one-tap credit question beside a dial, shaped like the sun in the logo, that explains a credit report. Phones show no dial. */
export default function CreditQuiz({ children }: { children: ReactNode }) {
  const [n, setN] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [part, setPart] = useState(0);
  const [wait, setWait] = useState(TURN_MS);
  const [over, setOver] = useState(false);
  const item = QUIZ[n];

  // Turn to the next part, except while the visitor points at the dial or reads an answer.
  const still = over || answer !== null;
  useEffect(() => {
    if (still || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => {
      setPart((part + 1) % PARTS.length);
      setWait(TURN_MS);
    }, wait);
    return () => clearTimeout(timer);
  }, [part, wait, still]);

  const pick = (i: number) => {
    setPart(i);
    setWait(AFTER_TAP_MS);
  };

  const choose = (yes: boolean) => {
    setAnswer(yes);
    setPart(item.part);
  };
  const next = () => {
    setN((n + 1) % QUIZ.length);
    setAnswer(null);
    setWait(TURN_MS);
  };
  const mark = (yes: boolean) => (answer === null ? undefined : yes === item.yes ? "right" : "wrong");

  return (
    <div className="wrap cq">
      <div className="cq-text">
        {children}
        <div className="cq-ask">
          <div className="cq-top">
            <p className="cq-tag">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12z" /></svg>
              <T>Quick quiz</T>
            </p>
            {answer !== null && <button type="button" onClick={next}><T>Try another question</T></button>}
          </div>
          <h2><T>{item.q}</T></h2>
          <div className="cq-ans">
            {[true, false].map((yes) => (
              <button key={String(yes)} type="button" className={mark(yes)} aria-pressed={answer === yes} onClick={() => choose(yes)}>
                {answer !== null && (yes === item.yes || yes === answer) && (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" /><path d={yes === item.yes ? "m7 12.5 3.5 3.5L17 9" : "m8 8 8 8M16 8l-8 8"} /></svg>
                )}
                {yes ? <T>Yes</T> : <T>No</T>}
              </button>
            ))}
          </div>
          <div className="cq-why" aria-live="polite">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-4.2 12.6c.7.6 1.2 1.4 1.2 2.4h6c0-1 .5-1.8 1.2-2.4A7 7 0 0 0 12 2z" fill="#ffc31f" /><path d="M9.5 19.5h5M10.5 22h3" fill="none" stroke="#51608a" strokeWidth="1.8" strokeLinecap="round" /></svg>
            {answer === null ? (
              <p><T>Tap an answer to find out.</T></p>
            ) : (
              <div>
                <b>{answer === item.yes ? <T>Correct!</T> : <T>Not quite.</T>} {item.yes ? <T>Answer: Yes.</T> : <T>Answer: No.</T>}</b>
                <p><T>{item.why}</T></p>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="cq-dial" onPointerEnter={(e) => e.pointerType === "mouse" && setOver(true)} onPointerLeave={() => setOver(false)}>
        <div className="cq-note">
          <b><T>{PARTS[part].label}</T></b>
          <p><T>{PARTS[part].note}</T></p>
        </div>
        <div className="cq-fan">
          <svg viewBox="0 0 1000 500" aria-hidden="true">
            {PARTS.map((p, i) => (
              <g key={p.label} className={i === part ? "on" : undefined} onClick={() => pick(i)}>
                <path d={wedge(i)} />
              </g>
            ))}
            <path className="hub" d="M240 500a260 260 0 0 1 520 0Z" />
            <path className="tip" d="M470 252 500 212l30 40Z" style={{ transform: `rotate(${(part + 0.5) * STEP - 90}deg)` }} />
          </svg>
          {PARTS.map((p, i) => {
            const [x, y] = at(388, (i + 0.5) * STEP);
            return (
              <button key={p.label} type="button" className={i === part ? "on" : undefined} aria-pressed={i === part} style={{ left: `${x / 10}%`, top: `${y / 5}%` }} onClick={() => pick(i)}>
                <span><T>{p.label}</T></span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
