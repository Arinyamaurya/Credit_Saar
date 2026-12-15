"use client";

import { useState } from "react";
import { useLang } from "../lib/i18n";
import T from "./T";

function band(score: number, t: (k: string, f?: string) => string) {
  if (score >= 750) return { text: t("b1", "Excellent"), color: "#066244", bg: "#d9f6e9" };
  if (score >= 700) return { text: t("b2", "Good"), color: "#0b5e43", bg: "#e3f7ee" };
  if (score >= 650) return { text: t("b3", "Fair"), color: "#8a5a05", bg: "#fdf0d3" };
  return { text: t("b4", "Needs work"), color: "#a3173a", bg: "#fde3e9" };
}

export default function Simulator() {
  const { lang, t } = useLang();
  const [pay, setPay] = useState(95);
  const [util, setUtil] = useState(30);
  const [age, setAge] = useState(5);
  const [enq, setEnq] = useState(2);

  // Illustrative teaching model, not how any bureau calculates scores.
  const sp = (pay - 50) / 50;
  const su = Math.max(0, 1 - Math.pow(util / 100, 0.8));
  const sa = Math.min(age / 10, 1);
  const se = Math.max(0, 1 - enq / 10);
  const score = Math.round((300 + 600 * (0.35 * sp + 0.3 * su + 0.15 * sa + 0.2 * se)) / 5) * 5;
  const b = band(score, t);

  let hint = "Paying on time and keeping card use low does the most.";
  if (pay < 90) hint = "Missed payments weigh heaviest. On-time payment is the biggest lever.";
  else if (util > 50) hint = "High card use signals risk. Keeping it under about 30% helps.";
  else if (enq > 5) hint = "Many recent enquiries can lower a score. Apply only when needed.";
  else if (age < 2) hint = "A short credit history limits the score. Age helps over time.";

  return (
    <div className="sim">
      <div>
        <span className="kicker"><T k="s_k">Hands-on</T></span>
        <h2><T k="s_h">Feel how a credit score moves</T></h2>
        <p className="lead"><T k="s_l">Drag the sliders and watch the score react.</T></p>
        <div className="ctl">
          <label htmlFor="s-pay"><span><T k="s1">On-time payments</T></span> <output>{pay}%</output></label>
          <input id="s-pay" type="range" min={50} max={100} value={pay} onChange={(e) => setPay(+e.target.value)} />
        </div>
        <div className="ctl">
          <label htmlFor="s-util"><span><T k="s2">Card limit used</T></span> <output>{util}%</output></label>
          <input id="s-util" type="range" min={0} max={100} value={util} onChange={(e) => setUtil(+e.target.value)} />
        </div>
        <div className="ctl">
          <label htmlFor="s-age"><span><T k="s3">Oldest account age</T></span> <output>{age} {age === 1 ? "yr" : "yrs"}</output></label>
          <input id="s-age" type="range" min={0} max={15} value={age} onChange={(e) => setAge(+e.target.value)} />
        </div>
        <div className="ctl" style={{ marginBottom: 0 }}>
          <label htmlFor="s-enq"><span><T k="s4">Recent loan enquiries</T></span> <output>{enq}</output></label>
          <input id="s-enq" type="range" min={0} max={10} value={enq} onChange={(e) => setEnq(+e.target.value)} />
        </div>
      </div>
      <div className="sres">
        <svg viewBox="0 0 320 190" role="img" aria-label="Estimated score gauge">
          <defs>
            <linearGradient id="sg" x1="0" x2="1">
              <stop offset="0" stopColor="#ef4565" />
              <stop offset=".5" stopColor="#f5a524" />
              <stop offset="1" stopColor="#14b87a" />
            </linearGradient>
          </defs>
          <path d="M30 172a130 130 0 0 1 260 0" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="20" strokeLinecap="round" />
          <path d="M30 172a130 130 0 0 1 260 0" fill="none" stroke="url(#sg)" strokeWidth="20" strokeLinecap="round" strokeDasharray="408" strokeDashoffset={(408 * (1 - (score - 300) / 600)).toFixed(1)} />
          <text x="160" y="142" textAnchor="middle" fontFamily="Sora,sans-serif" fontWeight="800" fontSize="64" fill="#fff">{score}</text>
          <text x="30" y="188" fontSize="12" fontWeight="600" fill="#93a4d1">300</text>
          <text x="290" y="188" textAnchor="end" fontSize="12" fontWeight="600" fill="#93a4d1">900</text>
        </svg>
        <div>
          <span className="band" style={{ color: b.color, background: b.bg }}>{b.text}</span>
        </div>
        <p className="hint">{lang === "en" ? hint : ""}</p>
        <p className="dis"><T k="s_dis">Illustrative teaching model, not how any credit bureau calculates scores.</T></p>
      </div>
    </div>
  );
}
