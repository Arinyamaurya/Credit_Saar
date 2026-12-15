import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import LeadForm from "../components/LeadForm";

export const metadata: Metadata = { title: "Enroll" };

export default function Enroll() {
  return (
    <>
      <div className="wrap ph">
        <span className="kicker"><T k="j1">Join a batch</T></span>
        <h1><T k="e_h">Tell us about you</T></h1>
        <p className="lead"><T k="e_l">We will call with batch dates, fees and payment options. No payment is taken on this form.</T></p>
      </div>
      <div className="wrap grid g2" style={{ alignItems: "start", gap: 34 }}>
        <div className="card formcard">
          <LeadForm>
            <div className="two">
              <label htmlFor="e-name"><span><T k="l_name">Full name</T></span><input id="e-name" required autoComplete="name" /></label>
              <label htmlFor="e-mob"><span><T k="l_mob">Mobile number</T></span><input id="e-mob" inputMode="tel" required autoComplete="tel" /></label>
            </div>
            <div className="two">
              <label htmlFor="e-mail"><span><T k="l_mail">Email</T></span><input id="e-mail" type="email" required autoComplete="email" /></label>
              <label htmlFor="e-prof"><span><T k="l_prof">Profession</T></span>
                <select id="e-prof"><option>Salaried</option><option>Self-employed</option><option>Student or job seeker</option><option>Loan or finance agent</option></select>
              </label>
            </div>
            <div className="two">
              <label htmlFor="e-lang"><span><T k="l_lang">Preferred language</T></span>
                <select id="e-lang"><option>English</option><option>Hindi</option></select>
              </label>
              <label htmlFor="e-state"><span><T k="l_state">State</T></span><input id="e-state" required autoComplete="address-level1" /></label>
            </div>
            <label htmlFor="e-city"><span><T k="l_city">City</T></span><input id="e-city" required autoComplete="address-level2" /></label>
            <button className="btn primary" type="submit" style={{ justifySelf: "start" }}><T k="e_btn">Send my details</T></button>
          </LeadForm>
        </div>
        <div>
          <h3><T k="e_next">What happens next</T></h3>
          <div className="path" style={{ gridTemplateColumns: "1fr" }}>
            <div style={{ paddingRight: 0, paddingBottom: 10 }}><h3><T k="st1">We call you</T></h3><p>Admissions confirms a batch in your language.</p></div>
            <div style={{ paddingRight: 0, paddingBottom: 10 }}><h3><T k="st2">You confirm</T></h3><p>You get app access and your class schedule.</p></div>
            <div style={{ paddingRight: 0 }}><h3><T k="st3">You begin</T></h3><p>Live sessions, Case Lab and checkpoints start.</p></div>
          </div>
          <p style={{ marginTop: 12 }}>Questions first? <Link href="/contact"><T k="n_contact">Contact us</T></Link> or read the <Link href="/faq"><T k="faq">FAQ</T></Link>.</p>
        </div>
      </div>
    </>
  );
}
