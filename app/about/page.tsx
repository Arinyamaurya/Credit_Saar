import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Download from "../components/Download";
import { TEACH_ART } from "../components/art";
import { AUDIENCE, BENEFITS, COURSE_PATH } from "../lib/data";
import { CASES, GROUP, PEOPLE_PHOTOS } from "../photos";
import T from "../components/T";

export const metadata: Metadata = {
  title: "About",
  description:
    "CreditSaar is a guided credit education platform that explains credit scores, credit reports and responsible borrowing in a practical, accessible way.",
};

const BEFORE = ["Scattered articles", "Confusing financial jargon", "Not knowing how a score is calculated", "Not knowing what a credit report shows"];
const AFTER = ["One clear course path", "Clear explanations and practical examples", "Knowing the main factors behind a score", "Reading the key sections of a report"];

export default function About() {
  return (
    <>
      <section className="hero home arch">
        <div className="wrap hero-in">
          <div>
            <h1><T>Credit education for better decisions</T></h1>
            <p className="lead"><T>CreditSaar is a guided credit education platform. We help people understand credit scores, credit reports, borrowing decisions and practical ways to improve their credit.</T></p>
            <Link className="btn outline-w" href={COURSE_PATH}><T>See what the course covers</T></Link>
          </div>
          <Image className="arch-photo" src={GROUP} alt="" preload placeholder="blur" sizes="(max-width: 960px) 100vw, 660px" />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="intro">
            <h2><T>From uncertainty to informed action</T></h2>
            <p className="lead"><T>Your credit profile can influence how lenders assess applications for loans and credit cards. We explain how it works in a practical and accessible way, step by step.</T></p>
          </div>
          <div className="shift">
            <div>
              <h3><T>Learning alone</T></h3>
              <ul>{BEFORE.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
            </div>
            <div>
              <h3><T>Learning with CreditSaar</T></h3>
              <ul>{AFTER.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap">
        {/* Only the three letters of the word are requested. Yatra One is under the SIL Open Font License. */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Yatra+One&text=%E0%A4%B8%E0%A4%BE%E0%A4%B0&display=swap" />
        <div className="saar">
          <svg className="saar-arcs" viewBox="0 0 200 200" aria-hidden="true"><circle cx="200" cy="0" r="104" strokeWidth="15" /><circle cx="200" cy="0" r="140" /><circle cx="200" cy="0" r="168" /></svg>
          <svg className="saar-arcs" viewBox="0 0 200 200" aria-hidden="true"><circle cx="200" cy="0" r="104" strokeWidth="15" /><circle cx="200" cy="0" r="140" /><circle cx="200" cy="0" r="168" /></svg>
          <div className="saar-word">
            <span lang="hi" aria-hidden="true">सार</span>
            <small><T>(Essence / Core)</T></small>
          </div>
          <div>
            <h2><T>Why “Saar”?</T></h2>
            <p><b><T>Saar means essence.</T></b> <T>Credit can feel complicated, so we cut to what matters and teach it in the order you will need it.</T></p>
            <div className="saar-foot">
              <ul>
                <li><T>Focused on what matters</T></li>
                <li><T>Step-by-step learning</T></li>
              </ul>
              <a href="#how-we-teach"><T>Our approach to learning</T><svg viewBox="0 0 20 14" aria-hidden="true"><path d="M1 7h17M12 1l6 6-6 6" /></svg></a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="how-we-teach">
        <div className="wrap">
          <h2><T>How we teach</T></h2>
          <ul className="teach">
            {BENEFITS.map(([t, d], i) => (
              <li key={t}>
                {i === 3 ? <Image src={CASES} alt="" placeholder="blur" sizes="(max-width: 700px) 100vw, 560px" /> : <div className="art">{TEACH_ART[i]}</div>}
                <div><h3><T>{t}</T></h3><p><T>{d}</T></p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split mid">
          <div>
            <h2><T>Who we teach</T></h2>
            <p className="lead"><T>You do not need to work in finance. The course begins with the fundamentals.</T></p>
            <div className="faces">{AUDIENCE.map((x, i) => <Image key={x} src={PEOPLE_PHOTOS[i]} alt="" placeholder="blur" sizes="84px" />)}</div>
          </div>
          <ul className="chips">{AUDIENCE.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="intro">
            <h2><T>What we do not promise</T></h2>
            <p className="lead"><T>CreditSaar provides education and practical guidance. Individual results depend on personal circumstances, lender policies and the accuracy of the learner’s information. We do not guarantee:</T></p>
          </div>
          <ul className="nope">
            <li><T>A particular credit-score increase</T></li>
            <li><T>Loan approval</T></li>
            <li><T>A financial outcome</T></li>
          </ul>
        </div>
      </section>

      <Download />
    </>
  );
}
