import T from "./T";
import { Lesson } from "./Phones";
import { PlayBadge } from "./ui";
import { QR_PATH } from "../lib/qr-path";
import LabelledSvg from "./LabelledSvg";

export default function Download() {
  return (
    <section className="wrap dl">
      <div className="dl-in">
        <div className="dl-text">
          <h2><T k="dl_h">Start learning about credit with CreditSaar</T></h2>
          <p><T k="dl_p">Watch the free introduction, explore the course structure and build practical knowledge about credit scores, credit reports and responsible borrowing.</T></p>
          <div className="dl-get">
            <PlayBadge label="Get the CreditSaar app on Google Play" />
            <div className="qrcard">
              <LabelledSvg className="qrsvg" label="QR code to download the CreditSaar Android app" viewBox="0 0 29 29">
                <path shapeRendering="crispEdges" stroke="#0b1b3f" d={QR_PATH} />
              </LabelledSvg>
              <b><T k="z_scan">Scan to download</T></b>
            </div>
          </div>
        </div>
        <div className="dl-phone" aria-hidden="true"><Lesson /></div>
      </div>
    </section>
  );
}
