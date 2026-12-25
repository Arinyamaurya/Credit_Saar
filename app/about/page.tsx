import type { Metadata } from "next";
import Link from "next/link";
import Download from "../components/Download";
import { Arcs, Person, TEACH_ART, Untangle } from "../components/art";
import { AUDIENCE, BENEFITS, COURSE_PATH } from "../lib/data";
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
      <section className="hero home">
        <Arcs />
        <div className="wrap hero-in">
          <div>
            <h1><T>Credit education for better decisions</T></h1>
            <p className="lead"><T>CreditSaar is a guided credit education platform. We help people understand credit scores, credit reports, borrowing decisions and practical ways to improve their credit.</T></p>
            <Link className="btn outline-w" href={COURSE_PATH}><T>See what the course covers</T></Link>
          </div>
          <Untangle />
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
        <div className="saar">
          <span lang="hi" aria-hidden="true">सार</span>
          <div>
            <h2><T>Why “Saar”?</T></h2>
            <p><T>Saar means essence. Credit can feel complicated, so we cut to what matters and teach it in the order you will need it.</T></p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2><T>How we teach</T></h2>
          <ul className="tiles four">
            {BENEFITS.slice(0, TEACH_ART.length).map(([t, d], i) => (
              <li key={t}><div className="art">{TEACH_ART[i]}</div><div><h3><T>{t}</T></h3><p><T>{d}</T></p></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split mid">
          <div>
            <h2><T>Who we teach</T></h2>
            <p className="lead"><T>You do not need to work in finance. The course begins with the fundamentals.</T></p>
            <div className="faces">{AUDIENCE.map((x, i) => <Person key={x} i={i} />)}</div>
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
