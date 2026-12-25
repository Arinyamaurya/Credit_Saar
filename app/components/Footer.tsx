import Link from "next/link";
import T from "./T";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div>
            <Link className="logo" href="/" aria-label="CreditSaar home">
              <img src="/logo-icon.png" alt="" width={44} height={32} />
              <span className="logo-text">
                Credit<span className="accent">Saar</span>
              </span>
            </Link>
            <p style={{ marginTop: 14, maxWidth: "34ch" }}>
              <T k="ft2">Credit education for better decisions.</T>
            </p>
            <div className="soc">
              <a href="https://www.facebook.com/" rel="noopener">Facebook</a>
              <a href="https://www.instagram.com/" rel="noopener">Instagram</a>
              <a href="https://www.linkedin.com/" rel="noopener">LinkedIn</a>
              <a href="https://www.youtube.com/" rel="noopener">YouTube</a>
            </div>
          </div>
          <div>
            <h4><T k="fl">Learn</T></h4>
            <ul>
              <li><Link href="/faq"><T k="faq">FAQ</T></Link></li>
            </ul>
          </div>
          <div>
            <h4><T k="fc">Company</T></h4>
            <ul>
              <li><Link href="/about"><T k="about_us">About us</T></Link></li>
              <li><Link href="/contact"><T k="n_contact">Contact us</T></Link></li>
            </ul>
          </div>
          <div>
            <h4><T k="fg">Legal</T></h4>
            <ul>
              <li><Link href="/privacy"><T k="pp">Privacy Policy</T></Link></li>
              <li><Link href="/terms"><T k="tc">Terms &amp; Conditions</T></Link></li>
              <li><Link href="/refund-policy"><T k="rp">Refund Policy</T></Link></li>
              <li><Link href="/disclaimer"><T k="dc">Disclaimer</T></Link></li>
            </ul>
          </div>
        </div>
        <div className="fine">
          <p>
            <T>© 2026 CreditSaar. All rights reserved. We provide education and do not guarantee a credit-score increase, loan approval or financial outcome.</T>{" "}
            <T>See the</T>{" "}
            <Link href="/disclaimer" style={{ textDecoration: "underline" }}><T>disclaimer</T></Link>.
          </p>
        </div>
      </div>
    </footer>
  );
}
