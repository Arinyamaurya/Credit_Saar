import type { Metadata } from "next";
import T from "../components/T";

export const metadata: Metadata = { title: "Disclaimer" };

export default function Disclaimer() {
  return (
    <div className="wrap ph post legal">
      <h1><T k="dc">Disclaimer</T></h1>
      <p className="note">Draft template. Have a lawyer review it before launch.</p>
      <p>Credit Saar provides education and training for aspiring credit advisors. We are not a credit bureau, a lender or a government body, and we do not guarantee any change to a credit score, loan approval or income.</p>
      <p>Scores and reports shown on this site are illustrative examples and do not represent real people.</p>
    </div>
  );
}
