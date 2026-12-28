import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import Download from "../components/Download";
import LeadForm from "../components/LeadForm";
import { Arcs, QuestionArt, TEACH_ART } from "../components/art";
import { COURSE_PATH } from "../lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact CreditSaar with questions about the credit education course or the Android app.",
};

export default function Contact() {
  return (
    <>
      <section className="hero home">
        <Arcs />
        <div className="wrap hero-in top">
          <div>
            <h1><T k="c_h">We would love to hear from you</T></h1>
            <p className="lead"><T k="c_l2">Questions about the course or the app? Write to us.</T></p>
            <QuestionArt />
          </div>
          <div className="card formcard">
            <LeadForm>
              <div className="two">
                <label htmlFor="c-name"><span><T k="l_name">Full name</T></span><input id="c-name" required autoComplete="name" /></label>
                <label htmlFor="c-mob"><span><T k="l_mob">Mobile number</T></span><input id="c-mob" inputMode="tel" required autoComplete="tel" /></label>
              </div>
              <label htmlFor="c-sub"><span><T k="l_sub">Subject</T></span><input id="c-sub" required /></label>
              <label htmlFor="c-msg"><span><T k="l_msg">Message</T></span><textarea id="c-msg" rows={4} required /></label>
              <button className="btn primary" type="submit"><T k="c_b">Send message</T></button>
            </LeadForm>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2><T>Other ways to get help</T></h2>
          <ul className="tiles help">
            <li>
              <div className="art">{TEACH_ART[5]}</div>
              <div><h3><T>Already learning with us?</T></h3><p><T>Raise a support ticket inside the app. You can follow replies and continue the conversation there.</T></p><Link href="/creditsaar-credit-score-course"><T>See how the app works</T></Link></div>
            </li>
            <li>
              <div className="art">{TEACH_ART[1]}</div>
              <div><h3><T>Looking for a quick answer?</T></h3><p><T>Read about the course, certificates, languages, support and what we do not guarantee.</T></p><Link href="/faq"><T>Read common questions</T></Link></div>
            </li>
            <li>
              <div className="art">{TEACH_ART[0]}</div>
              <div><h3><T>Deciding if it is for you?</T></h3><p><T>Look through the course topics, from credit score basics to real-world case studies.</T></p><Link href={COURSE_PATH}><T>See the course topics</T></Link></div>
            </li>
          </ul>
        </div>
      </section>

      <Download />
    </>
  );
}
