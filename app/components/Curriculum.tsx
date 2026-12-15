"use client";

import { useState } from "react";
import { MODULES } from "../lib/data";
import { useLang } from "../lib/i18n";

export default function Curriculum() {
  const { lang, t } = useLang();
  const [i, setI] = useState(0);
  const m = MODULES[i];
  const en = lang === "en";

  return (
    <div className="cur">
      <div className="mtabs" role="tablist">
        {MODULES.map((mod, k) => (
          <button key={mod.title} className="mtab" type="button" role="tab" aria-selected={k === i} onClick={() => setI(k)}>
            <span>0{k + 1}</span>
            <em style={{ fontStyle: "normal" }}>{t(`m${k + 1}`, mod.title)}</em>
          </button>
        ))}
      </div>
      <div className="mpanel" role="tabpanel">
        <span className="tag">{t("mod", "Module")} {i + 1}</span>
        <h3 style={{ marginTop: 16 }}>{t(`m${i + 1}`, m.title)}</h3>
        {en && (
          <>
            <p style={{ color: "var(--mut)" }}>{m.blurb}</p>
            <ul>{m.points.map((x) => <li key={x}>{x}</li>)}</ul>
          </>
        )}
      </div>
    </div>
  );
}
