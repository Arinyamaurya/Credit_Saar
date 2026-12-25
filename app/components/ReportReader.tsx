"use client";

import { useState } from "react";
import { useLang } from "../lib/i18n";
import T from "./T";

// 24 months, oldest first. "l" is a late payment.
const MONTHS = "ooooooooloooooooollooooo".split("");

function Months() {
  const { t } = useLang();
  const label = "24 months, 3 paid late";
  return (
    <span className="rr-months" role="img" aria-label={t(label, label)}>
      {MONTHS.map((m, i) => <i key={i} className={m === "l" ? "late" : undefined} />)}
    </span>
  );
}

const ROWS = [
  {
    id: "score",
    label: "Credit score",
    value: <b className="rr-score">648 <small><T>out of 900</T></small></b>,
    note: "One number that sums up the rest of the page. The course starts with what goes into it.",
  },
  {
    id: "history",
    label: "Payment history",
    value: (
      <Months />
    ),
    note: "Each box is a month. The red ones were paid late, and lenders can see the pattern, not just the latest bill.",
  },
  {
    id: "util",
    label: "Credit card",
    value: (
      <span className="rr-util">
        <span><T>₹28,000 used of ₹1,00,000</T></span>
        <span className="rr-bar"><i style={{ width: "28%" }} /></span>
      </span>
    ),
    note: "This share of the limit in use, 28% here, is called credit utilisation.",
  },
  {
    id: "loan",
    label: "Personal loan",
    value: <span className="rr-status"><T>Settled</T></span>,
    note: "“Settled” is not the same as “closed”. It usually means the lender accepted less than the full amount.",
  },
  {
    id: "enq",
    label: "Enquiries",
    value: <span><T>4 in the last 6 months</T></span>,
    note: "Applying for a loan or card can add an enquiry. Several close together may influence a lender’s decision.",
  },
];

/** Hero piece: a sample credit report whose lines explain themselves when selected. */
export default function ReportReader() {
  const [on, setOn] = useState("history");
  const row = ROWS.find((r) => r.id === on)!;

  return (
    <div className="rr">
      <div className="rr-sheet">
        <div className="rr-head">
          <b><T>Credit report</T></b>
          <span><T>Sample, not a real person</T></span>
        </div>
        {ROWS.map((r) => (
          <button key={r.id} type="button" className="rr-row" aria-pressed={r.id === on} onClick={() => setOn(r.id)}>
            <span className="rr-label"><T>{r.label}</T></span>
            {r.value}
          </button>
        ))}
      </div>
      <div className="rr-note" aria-live="polite">
        <b><T>{row.label}</T></b>
        <p><T>{row.note}</T></p>
      </div>
      <p className="rr-tip"><T>Tap a line to see what it means.</T></p>
    </div>
  );
}
