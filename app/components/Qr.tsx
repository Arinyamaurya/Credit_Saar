import qrcode from "qrcode-generator";
import { PLAY_URL } from "../lib/data";
import LabelledSvg from "./LabelledSvg";
import T from "./T";

// Drawn from PLAY_URL when the site is built, so the buttons and every QR code share one link.
const qr = qrcode(0, "M");
qr.addData(PLAY_URL);
qr.make();
const N = qr.getModuleCount();
const ICON = 5; // modules cleared in the middle for the Android icon
const ICON_AT = (N - ICON) / 2;

const inIcon = (v: number) => v >= ICON_AT && v < ICON_AT + ICON;
function dark(x: number, y: number) {
  if (x < 0 || y < 0 || x >= N || y >= N || (inIcon(x) && inIcon(y))) return false;
  const corner = (x < 7 && (y < 7 || y >= N - 7)) || (x >= N - 7 && y < 7);
  return !corner && qr.isDark(y, x);
}

// Neighbouring modules are joined into rounded strokes. Separate dots look similar but often fail to scan.
let strokes = "";
for (let y = 0; y < N; y++)
  for (let x = 0; x < N; x++) {
    if (!dark(x, y)) continue;
    let w = 0;
    let h = 0;
    if (!dark(x - 1, y)) {
      while (dark(x + w + 1, y)) w++;
      strokes += `M${x} ${y}h${w}`;
    }
    if (!dark(x, y - 1)) {
      while (dark(x, y + h + 1)) h++;
      if (h) strokes += `M${x} ${y}v${h}`;
    }
  }

const CORNERS = [[0, 0], [N - 7, 0], [0, N - 7]];

/** Hidden on phones, where a visitor cannot scan their own screen and gets a link instead. */
export default function Qr() {
  return (
    <div className="qr">
      <LabelledSvg className="qrsvg" label="QR code to download the CreditSaar Android app" viewBox={`0 0 ${N} ${N}`}>
        <path d={strokes} transform="translate(.5 .5)" fill="none" stroke="#0b1b3f" strokeWidth=".94" strokeLinecap="round" />
        {CORNERS.map(([x, y]) => (
          <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
            <rect x=".5" y=".5" width="6" height="6" rx="1.5" fill="none" stroke="#0b1b3f" />
            <rect x="2" y="2" width="3" height="3" rx=".7" fill="#0b1b3f" />
          </g>
        ))}
        <g transform={`translate(${ICON_AT + 0.4} ${ICON_AT + 1.1}) scale(.175)`}>
          <path d="M0 13a12 12 0 0 1 24 0z" fill="#157a55" />
          <path d="M5.4 4.6 3.2.8M18.6 4.6l2.2-3.8" fill="none" stroke="#157a55" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M6.6 8.6h0M17.4 8.6h0" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </LabelledSvg>
      <div className="qrtext">
        <b><T k="z_scan">Scan to download</T></b>
        <span><T>Available on Android</T></span>
      </div>
    </div>
  );
}
