import Link from "next/link";
import BackToTop from "./BackToTop";
import T from "./T";
import { PLAY_URL } from "../lib/data";

// TODO: these open each network's own home page. Put CreditSaar's page addresses here before launch.
const SOCIAL = [
  { name: "Facebook", href: "https://www.facebook.com/", icon: <path d="M13.6 21v-8.1h2.8l.45-3.3H13.6V7.5c0-.95.3-1.6 1.65-1.6H17V3.1C16.7 3.05 15.7 3 14.6 3c-2.5 0-4.2 1.5-4.2 4.3v2.3H7.6v3.3h2.8V21z" /> },
  { name: "Instagram", href: "https://www.instagram.com/", icon: <><rect x="3.9" y="3.9" width="16.2" height="16.2" rx="4.6" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="12" cy="12" r="3.7" fill="none" stroke="currentColor" strokeWidth="1.9" /><circle cx="16.6" cy="7.4" r="1.2" /></> },
  { name: "LinkedIn", href: "https://www.linkedin.com/", icon: <><circle cx="5.7" cy="5.6" r="1.95" /><path d="M4 9.2h3.4V20H4zM9.5 9.2h3.25v1.5c.5-.9 1.65-1.75 3.35-1.75 3.5 0 4.15 2.3 4.15 5.3V20h-3.4v-5.15c0-1.25 0-2.85-1.7-2.85s-2 1.35-2 2.75V20H9.5z" /></> },
  { name: "YouTube", href: "https://www.youtube.com/", icon: <path fillRule="evenodd" d="M21.6 7.2a2.5 2.5 0 0 0-1.75-1.8C18.3 5 12 5 12 5s-6.3 0-7.85.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.75 1.8C5.7 19 12 19 12 19s6.3 0 7.85-.4a2.5 2.5 0 0 0 1.75-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" /> },
];

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fg">
          <div className="fbrand">
            <Link className="logo" href="/" aria-label="CreditSaar home">
              <img src="/logo-icon.png" alt="" width={44} height={32} />
              <span className="logo-text">
                Credit<span className="accent">Saar</span>
              </span>
            </Link>
            <a className="fapp" href={PLAY_URL} target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 11l5 5 5-5M4 21h16" /></svg>
              <T>Download the app</T>
            </a>
            <p style={{ marginTop: 14, maxWidth: "34ch" }}>
              <T k="ft2">Credit education for better decisions.</T>
            </p>
            <ul className="soc">
              {SOCIAL.map(({ name, href, icon }) => (
                <li key={name}><a href={href} target="_blank" rel="noopener" aria-label={name}><svg viewBox="0 0 24 24" aria-hidden="true">{icon}</svg></a></li>
              ))}
            </ul>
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
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
