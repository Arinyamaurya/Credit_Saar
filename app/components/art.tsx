import type { ReactNode } from "react";
import LabelledSvg from "./LabelledSvg";
import T from "./T";

/** Small drawings for the home page. All decorative, so they are hidden from screen readers. */
function Art({ children, box = "0 0 240 120" }: { children: ReactNode; box?: string }) {
  return <svg viewBox={box} aria-hidden="true" focusable="false">{children}</svg>;
}

const C = { ink: "#0b1b3f", blue: "#0a4fdb", sky: "#a9c7ff", mark: "#ffe25c", late: "#cf2f47", good: "#157a55", mint: "#7fd3b0", paper: "#fff" };

/** One drawing per entry in LEARN, in the same order. */
export const LEARN_ART: ReactNode[] = [
  // Score gauge
  <Art key="score">
    <g fill="none" strokeWidth="17">
      <path d="M52 108a68 68 0 0 1 20-48" stroke={C.late} />
      <path d="M76 56a68 68 0 0 1 41-16" stroke={C.mark} />
      <path d="M123 40a68 68 0 0 1 65 68" stroke={C.mint} />
    </g>
    <path d="M120 108l34-40" stroke={C.paper} strokeWidth="6" strokeLinecap="round" />
    <circle cx="120" cy="108" r="9" fill={C.paper} />
  </Art>,
  // Report under a magnifier
  <Art key="report">
    <path d="M66 14h92v106H66z" fill={C.paper} />
    <path d="M80 34h44M80 52h64M80 70h64M80 88h36" stroke={C.sky} strokeWidth="7" />
    <path d="M80 52h40" stroke={C.blue} strokeWidth="7" />
    <circle cx="152" cy="68" r="25" fill="#fff" fillOpacity=".75" stroke={C.ink} strokeWidth="7" />
    <path d="M171 87l19 19" stroke={C.ink} strokeWidth="10" strokeLinecap="round" />
  </Art>,
  // Payment calendar
  <Art key="history">
    {Array.from({ length: 24 }, (_, i) => (
      <rect key={i} x={29 + (i % 8) * 23} y={27 + Math.floor(i / 8) * 24} width="18" height="18" rx="3" fill={i === 9 || i === 18 ? C.late : C.good} />
    ))}
  </Art>,
  // Enquiry stamps
  <Art key="enquiry">
    <g strokeWidth="4" stroke={C.ink}>
      <path d="M46 36l74-13 13 74-74 13z" fill={C.sky} />
      <path d="M112 26l74 8-8 74-74-8z" fill={C.paper} />
    </g>
    <path d="M126 50l42 5M124 66l42 5M122 82l24 3" stroke={C.blue} strokeWidth="6" />
  </Art>,
  // Flagged line
  <Art key="issue">
    <path d="M44 24h152v22H44zM44 82h152v22H44z" fill={C.paper} />
    <path d="M34 50h172v28H34z" fill={C.mark} />
    <path d="M56 35h62M56 64h80M56 93h52" stroke={C.ink} strokeWidth="6" />
    <circle cx="188" cy="64" r="17" fill={C.late} />
    <path d="M188 55v10M188 72v1" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
  </Art>,
  // Balance growing on time
  <Art key="repay">
    <path d="M54 82h28v38H54zM92 64h28v56H92zM130 44h28v76h-28z" fill={C.paper} />
    <path d="M168 22h28v98h-28z" fill={C.mark} />
    <path d="M56 60l44-20 32-12 28-16" fill="none" stroke={C.paper} strokeWidth="5" strokeLinecap="round" strokeDasharray="1 10" />
  </Art>,
];

type Look = { bg: string; skin: string; hair: string; top: string; style: "short" | "long" | "bun" | "turban" | "scarf"; glasses?: boolean; beard?: boolean };

/** One person per entry in AUDIENCE, in the same order. */
const LOOKS: Look[] = [
  { bg: "#ffe25c", skin: "#c98a5e", hair: "#1c1a22", top: C.late, style: "long" },
  { bg: "#a9c7ff", skin: "#9c623c", hair: "#17151c", top: C.blue, style: "short", glasses: true },
  { bg: "#bfe9d7", skin: "#d79c70", hair: "#2a1d1a", top: C.blue, style: "bun" },
  { bg: "#ffc9b8", skin: "#a86b43", hair: "#0a4fdb", top: C.ink, style: "turban", beard: true },
  { bg: "#a9c7ff", skin: "#c48457", hair: "#1c1a22", top: C.ink, style: "bun", glasses: true },
  { bg: "#ffe25c", skin: "#8a5534", hair: "#17151c", top: C.good, style: "short", beard: true },
  { bg: "#bfe9d7", skin: "#d39568", hair: "#cf2f47", top: C.blue, style: "scarf" },
];

export function Person({ i }: { i: number }) {
  const p = LOOKS[i % LOOKS.length];
  const id = `person-${i}`;
  return (
    <Art box="0 0 120 120">
      <clipPath id={id}><circle cx="60" cy="60" r="60" /></clipPath>
      <g clipPath={`url(#${id})`}>
        <path d="M0 0h120v120H0z" fill={p.bg} />
        {p.style === "long" && <path d="M33 54c0-40 54-40 54 0v42H33z" fill={p.hair} />}
        {p.style === "bun" && <circle cx="60" cy="16" r="11" fill={p.hair} />}
        {p.style === "scarf" && <path d="M30 56c0-46 60-46 60 0l6 54H24z" fill={p.hair} />}
        <path d="M14 124c0-26 20-34 46-34s46 8 46 34z" fill={p.top} />
        <path d="M50 72h20v20c0 11-20 11-20 0z" fill={p.skin} />
        <path d="M50 78c6 6 14 6 20 0v6c-6 5-14 5-20 0z" fill="#000" opacity=".16" />
        <rect x="40" y="32" width="40" height="50" rx="20" fill={p.skin} />
        {p.beard && <path d="M40 58c4 8 8 7 20 7s16 1 20-7v6c0 26-40 26-40 0z" fill={p.style === "turban" ? "#1c1a22" : p.hair} />}
        {p.style === "turban" && <><path d="M34 46c-4-38 56-38 52 0-14-10-38-10-52 0z" fill={p.hair} /><path d="M38 34c14-12 32-12 44 2" fill="none" stroke="#fff" strokeOpacity=".45" strokeWidth="3" /></>}
        {p.style === "scarf" && <path d="M38 52c0-26 44-26 44 0-8-12-36-12-44 0z" fill={p.hair} />}
        {(p.style === "short" || p.style === "bun" || p.style === "long") && <path d="M38 52c-3-34 47-34 44 0-4-10-10-14-20-14-12 0-20 3-24 14z" fill={p.hair} />}
        <g fill={C.ink}><circle cx="52" cy="56" r="2.4" /><circle cx="68" cy="56" r="2.4" /></g>
        {p.glasses && <g fill="none" stroke={C.ink} strokeWidth="2.2"><circle cx="52" cy="56" r="7" /><circle cx="68" cy="56" r="7" /><path d="M59 56h2" /></g>}
        <path d="M54 69c3 4 9 4 12 0" fill="none" stroke={p.beard ? "#fff" : C.ink} strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </Art>
  );
}

export function Certificate() {
  return (
    <LabelledSvg className="cert" viewBox="0 0 420 300" label="Illustration of a CreditSaar course certificate">
      <path d="M44 40h340v232H44z" fill={C.blue} transform="rotate(4 210 150)" />
      <path d="M36 28h348v236H36z" fill={C.paper} />
      <path d="M50 42h320v208H50z" fill="none" stroke={C.sky} strokeWidth="2" />
      <image href="/logo-icon.png" x="180" y="56" width="60" height="30" />
      <text x="210" y="118" textAnchor="middle" fontSize="24" fontWeight="700" fill={C.ink}><T>Course certificate</T></text>
      <text x="210" y="146" textAnchor="middle" fontSize="15" fill="#51608a"><T>Your name here</T></text>
      <path d="M120 160h180" stroke={C.ink} strokeWidth="1.5" />
      <path d="M150 186h120M170 204h80" stroke={C.sky} strokeWidth="6" />
      <path d="M302 226l-8 52 22-14 22 14-8-52z" fill={C.late} />
      <circle cx="316" cy="212" r="29" fill={C.mark} />
      <path d="M303 212l9 9 17-19" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </LabelledSvg>
  );
}

/** Score-gauge arcs behind the hero, echoing the arch in the logo. */
export function Arcs() {
  return (
    <svg className="arcs" viewBox="0 0 900 450" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="54">
        <path d="M40 450a410 410 0 0 1 820 0" stroke="#0e3b94" />
        <path d="M120 450a330 330 0 0 1 660 0" stroke="#0c45b4" />
        <path d="M200 450a250 250 0 0 1 500 0" stroke={C.blue} />
      </g>
    </svg>
  );
}

/** About page hero: a tangle goes in, one clear line comes out. */
export function Untangle() {
  return (
    <LabelledSvg className="untangle" viewBox="0 0 560 360" label="Illustration of a tangled line passing through a CreditSaar lesson and coming out straight">
      <path d="M4 196c60-150 130 60 60 84S-10 120 92 92s120 150 40 176-90-130 6-160 92 60 40 92-76-30-20-60 60 40 76 40" fill="none" stroke="#a9c7ff" strokeWidth="9" strokeLinecap="round" />
      <path d="M356 180h168" stroke={C.mark} strokeWidth="13" strokeLinecap="round" />
      <path d="M498 148l34 32-34 32" fill="none" stroke={C.mark} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="204" y="34" width="164" height="292" rx="26" fill="#0a1026" />
      <rect x="213" y="43" width="146" height="274" rx="18" fill={C.paper} />
      <image href="/logo-icon.png" x="246" y="62" width="80" height="40" />
      <rect x="227" y="118" width="118" height="70" rx="9" fill={C.blue} />
      <path d="M278 138v30l26-15z" fill={C.paper} />
      <rect x="227" y="202" width="118" height="26" rx="6" fill="#d3f0e3" />
      <rect x="227" y="236" width="118" height="26" rx="6" fill={C.mark} />
      <rect x="227" y="270" width="118" height="26" rx="6" fill="#eef4ff" />
      <path d="M260 215h62M260 249h70M260 283h48" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M237 215l5 5 8-9" fill="none" stroke={C.good} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="243" cy="249" r="5" fill={C.ink} /><circle cx="243" cy="283" r="5" fill="none" stroke={C.ink} strokeWidth="2.5" />
    </LabelledSvg>
  );
}

/** Drawings for BENEFITS, in the same order. The About page shows the first four. */
export const TEACH_ART: ReactNode[] = [
  // Steps
  <Art key="order">
    <path d="M30 120V96h45V74h45V52h45V30h45v90z" fill={C.paper} />
    <path d="M165 120V30h45v90z" fill={C.mark} />
    <path d="M187 30V8" stroke={C.ink} strokeWidth="5" /><path d="M187 6h24l-6 8 6 8h-24z" fill={C.late} />
    <g fill={C.ink} fontSize="17" fontWeight="700" textAnchor="middle"><text x="52" y="114">1</text><text x="97" y="92">2</text><text x="142" y="70">3</text><text x="187" y="50">4</text></g>
  </Art>,
  // Jargon to plain words
  <Art key="plain">
    <path d="M26 20h92v52H60l-16 16V72H26z" fill={C.ink} />
    <path d="M40 38q8-10 16 0t16 0 16 0 16 0M40 55q8-10 16 0t16 0 16 0" fill="none" stroke={C.mark} strokeWidth="5" strokeLinecap="round" />
    <path d="M124 44h92v52h-18v16l-16-16h-58z" fill={C.paper} />
    <path d="M140 62h60M140 79h40" stroke={C.blue} strokeWidth="6" strokeLinecap="round" />
  </Art>,
  // Pause and resume
  <Art key="pace">
    <rect x="38" y="16" width="164" height="88" rx="10" fill={C.ink} />
    <path d="M108 36v30M130 36v30" stroke={C.paper} strokeWidth="10" strokeLinecap="round" />
    <path d="M56 88h128" stroke="#51608a" strokeWidth="6" strokeLinecap="round" />
    <path d="M56 88h70" stroke={C.mark} strokeWidth="6" strokeLinecap="round" /><circle cx="126" cy="88" r="8" fill={C.mark} />
  </Art>,
  // Case folder
  <Art key="cases">
    <path d="M52 26h52l12 14h72v72H52z" fill={C.ink} />
    <path d="M70 18h100v80H70z" fill={C.paper} transform="rotate(-4 120 58)" />
    <path d="M84 40h50M84 56h70" stroke={C.sky} strokeWidth="7" />
    <path d="M44 62h152l-10 50H54z" fill={C.mark} />
    <path d="M100 88l12 11 24-24" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
  </Art>,
  // Progress ring
  <Art key="progress">
    <circle cx="86" cy="60" r="38" fill="none" stroke="#fff" strokeWidth="14" />
    <circle cx="86" cy="60" r="38" fill="none" stroke={C.mark} strokeWidth="14" strokeDasharray="167 239" transform="rotate(-90 86 60)" />
    <text x="86" y="67" textAnchor="middle" fontSize="20" fontWeight="700" fill={C.paper}>70%</text>
    <path d="M178 66l-7 40 15-9 15 9-7-40z" fill={C.late} /><circle cx="186" cy="48" r="24" fill={C.paper} />
    <path d="M175 48l8 8 14-15" fill="none" stroke={C.good} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
  </Art>,
  // Support chat
  <Art key="support">
    <rect x="36" y="16" width="112" height="40" rx="12" fill={C.paper} /><path d="M52 32h74M52 43h46" stroke={C.sky} strokeWidth="6" strokeLinecap="round" />
    <rect x="92" y="66" width="112" height="40" rx="12" fill={C.blue} /><path d="M108 82h74M108 93h40" stroke={C.paper} strokeWidth="6" strokeLinecap="round" />
    <circle cx="62" cy="86" r="16" fill={C.late} /><path d="M55 86l5 5 9-10" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </Art>,
  // Scripts
  <Art key="language">
    <g fontWeight="700" fontSize="34" textAnchor="middle">
      <rect x="30" y="30" width="56" height="60" rx="10" fill={C.paper} transform="rotate(-6 58 60)" /><text x="58" y="72" fill={C.blue}>A</text>
      <rect x="92" y="24" width="56" height="60" rx="10" fill={C.mark} /><text x="120" y="68" fill={C.ink}>अ</text>
      <rect x="154" y="30" width="56" height="60" rx="10" fill={C.paper} transform="rotate(6 182 60)" /><text x="182" y="72" fill={C.late}>த</text>
    </g>
  </Art>,
];

/** Course page hero: the five topic groups as stops on one road. */
export function CourseMap() {
  const stops: [number, number, string, string, "start" | "end"][] = [
    [96, 392, C.mark, "Basics", "start"],
    [420, 322, "#ffc9b8", "Problems", "end"],
    [110, 238, C.sky, "Managing credit", "start"],
    [420, 158, C.mint, "Working in credit", "end"],
    [150, 74, C.paper, "Case studies", "start"],
  ];
  return (
    <LabelledSvg className="map" viewBox="0 0 520 440" label="Illustration of the course as a road with five stops: basics, problems, managing credit, working in credit, and case studies">
      <path d="M96 392h300a35 35 0 0 0 0-70H130a42 42 0 0 1 0-84h270a40 40 0 0 0 0-80H160a42 42 0 0 1 0-84h290" fill="none" stroke="#0a1026" strokeWidth="44" strokeLinecap="round" />
      <path d="M96 392h300a35 35 0 0 0 0-70H130a42 42 0 0 1 0-84h270a40 40 0 0 0 0-80H160a42 42 0 0 1 0-84h290" fill="none" stroke={C.paper} strokeWidth="4" strokeDasharray="14 14" />
      <path d="M450 76V14" stroke={C.paper} strokeWidth="7" strokeLinecap="round" /><path d="M453 14h50l-13 17 13 17h-50z" fill={C.mark} />
      {stops.map(([x, y, fill, label, side], i) => {
        return (
          <g key={label}>
            <foreignObject x={side === "start" ? x + 34 : x - 334} y={y - 18} width="300" height="36">
              <div className={`stop ${side}`}><b style={{ background: fill }}><T>{label}</T></b></div>
            </foreignObject>
            <circle cx={x} cy={y} r="29" fill={fill} stroke="#0a1026" strokeWidth="5" />
            <text x={x} y={y + 9} textAnchor="middle" fontSize="26" fontWeight="700" fill={C.ink}>{i + 1}</text>
          </g>
        );
      })}
    </LabelledSvg>
  );
}

/** FAQ hero: a question bubble answered by another. */
export function QuestionArt() {
  return (
    <svg className="qart" viewBox="0 0 520 330" aria-hidden="true" focusable="false">
      <path d="M52 22h196a24 24 0 0 1 24 24v132a24 24 0 0 1-24 24H124l-44 42v-42H52a24 24 0 0 1-24-24V46a24 24 0 0 1 24-24z" fill={C.mark} />
      <text x="150" y="162" textAnchor="middle" fontSize="150" fontWeight="700" fill={C.ink}>?</text>
      <path d="M262 112h206a24 24 0 0 1 24 24v120a24 24 0 0 1-24 24h-24v40l-42-40H262a24 24 0 0 1-24-24V136a24 24 0 0 1 24-24z" fill={C.paper} />
      <path d="M276 156h146M276 188h176M276 220h104" stroke={C.sky} strokeWidth="13" strokeLinecap="round" />
      <circle cx="446" cy="238" r="27" fill={C.good} /><path d="M433 238l9 10 17-19" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
