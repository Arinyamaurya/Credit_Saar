import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import LeadForm from "../components/LeadForm";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <div className="wrap ph">
        <span className="kicker"><T k="n_contact">Contact</T></span>
        <h1><T k="c_h">We would love to hear from you</T></h1>
        <p className="lead"><T k="c_l">Questions about the program, batches or the app? Write to us.</T></p>
      </div>
      <div className="wrap grid g2" style={{ alignItems: "start", gap: 28 }}>
        <div className="card">
          <h3>Reach us</h3>
          <p>Phone and email details will be added here before launch.</p>
          <h3 style={{ marginTop: 24 }}>Quick links</h3>
          <div className="row">
            <Link className="btn ghost" href="/enroll">Enroll</Link>
            <Link className="btn ghost" href="/get-app"><T k="p3">Android app</T></Link>
            <Link className="btn ghost" href="/faq"><T k="faq">FAQ</T></Link>
          </div>
        </div>
        <div className="card formcard">
          <LeadForm>
            <div className="two">
              <label htmlFor="c-name"><span><T k="l_name">Full name</T></span><input id="c-name" required autoComplete="name" /></label>
              <label htmlFor="c-mob"><span><T k="l_mob">Mobile number</T></span><input id="c-mob" inputMode="tel" required autoComplete="tel" /></label>
            </div>
            <label htmlFor="c-sub"><span><T k="l_sub">Subject</T></span><input id="c-sub" required /></label>
            <label htmlFor="c-msg"><span><T k="l_msg">Message</T></span><textarea id="c-msg" rows={4} required /></label>
            <button className="btn primary" type="submit" style={{ justifySelf: "start" }}><T k="c_b">Send message</T></button>
          </LeadForm>
        </div>
      </div>
    </>
  );
}
