import Image from "next/image";
import T from "./T";
import { PlayBadge } from "./ui";
import { TOGETHER } from "../photos";
import Qr from "./Qr";

export default function Download() {
  return (
    <section className="wrap dl">
      <div className="dl-in">
        <Image src={TOGETHER} alt="" sizes="(max-width: 860px) 100vw, 840px" />
        <div className="dl-text">
          <h2><T k="dl_h">Start learning about credit with CreditSaar</T></h2>
          <p><T k="dl_p">Watch the free introduction, explore the course structure and build practical knowledge about credit scores, credit reports and responsible borrowing.</T></p>
          <div className="dl-get">
            <PlayBadge label="Get the CreditSaar app on Google Play" />
            <Qr />
          </div>
        </div>
      </div>
    </section>
  );
}
