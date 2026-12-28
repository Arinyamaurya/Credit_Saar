import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Download from "../components/Download";
import JsonLd from "../components/JsonLd";
import Qr from "../components/Qr";
import Topics from "../components/Topics";
import { Certificate, TEACH_ART } from "../components/art";
import { Faq, PlayBadge } from "../components/ui";
import { AUDIENCE, BENEFITS, FAQS, LEARN, NO_GUARANTEE, OUTCOMES, SEO_KEYWORDS } from "../lib/data";
import { CLASSROOM, LEARNER, LESSON } from "../photos";
import T from "../components/T";

const DESCRIPTION =
  "A guided credit score and credit report course: how CIBIL scores are calculated, reading a report, disputes, utilisation, loan planning and real-world case studies.";

export const metadata: Metadata = {
  title: "Credit Score Course: Learn CIBIL Scores and Credit Reports",
  description: DESCRIPTION,
  keywords: SEO_KEYWORDS,
};

export default function Course() {
  return (
    <>
      <JsonLd data={{ "@type": "Course", name: "CreditSaar credit score course", description: DESCRIPTION, provider: { "@type": "Organization", name: "CreditSaar" } }} />
      <section className="hero home wide">
        <div className="wrap hero-in">
          <div>
            <h1><T>A credit score course you can follow step by step</T></h1>
            <p className="lead"><T>CreditSaar is a guided credit education platform that helps you understand credit scores, credit reports, borrowing decisions and practical credit improvement strategies.</T></p>
            <div className="row">
              <PlayBadge label="Get the CreditSaar app on Google Play" />
              <a className="btn outline-w" href="#topics"><T>Course topics</T></a>
            </div>
            <p className="meta"><T>Start with the free introduction.</T></p>
            <Qr />
          </div>
          <div className="wide-photo"><Image src={LESSON} alt="" preload placeholder="blur" sizes="(max-width: 960px) 100vw, 64vw" /></div>
        </div>
      </section>

      <section className="sec" id="topics">
        <div className="wrap">
          <div className="intro">
            <h2><T>Course topics</T></h2>
            <p className="lead"><T>Short, progressive video lessons that start with the foundations and move on to practical work.</T></p>
          </div>
          <Topics />
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap learn">
          <div>
            <h2><T>What you will understand</T></h2>
            <p><T>Instead of relying on scattered articles or confusing financial jargon, you follow a clear course path and build your knowledge step by step.</T></p>
          </div>
          <ul className="ticks">{LEARN.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2><T>Why learn with CreditSaar?</T></h2>
          <ul className="tiles four">
            {BENEFITS.map(([t, d], i) => (
              <li key={t}><div className="art">{TEACH_ART[i]}</div><div><h3><T>{t}</T></h3><p><T>{d}</T></p></div></li>
            ))}
            <li className="more">
              <h3><T>Get the CreditSaar app on Google Play</T></h3>
              <Qr />
              <PlayBadge label="Get the CreditSaar app on Google Play" />
            </li>
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split mid">
          <div>
            <h2><T>Who the course is for</T></h2>
            <p className="lead"><T>It suits complete beginners as well as people who already work with loans and credit.</T></p>
            <Image className="photo" src={CLASSROOM} alt="" placeholder="blur" sizes="(max-width: 860px) 100vw, 560px" />
          </div>
          <ul className="chips">{AUDIENCE.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split mid">
          <div className="certpic">
            <Image src={LEARNER} alt="" placeholder="blur" sizes="(max-width: 860px) 100vw, 520px" />
            <Certificate />
          </div>
          <div>
            <h2><T>After the course</T></h2>
            <p className="lead"><T>You should be better prepared to:</T></p>
            <ul className="ticks">{OUTCOMES.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
          </div>
        </div>
        <div className="wrap"><p className="promise"><T>{NO_GUARANTEE}</T></p></div>
      </section>

      <section className="sec tint">
        <div className="wrap split">
          <div>
            <h2><T>Questions about the course</T></h2>
            <div className="ask on-tint">
              <p className="msg"><T>Can I try it before the full course?</T></p>
              <p className="msg me"><T>Yes. Start with the free introduction in the app.</T></p>
              <div className="row">
                <Link className="btn primary" href="/faq"><T>All questions</T></Link>
                <Link className="btn ghost" href="/contact"><T>Contact us</T></Link>
              </div>
            </div>
          </div>
          <div>{FAQS.map((f, i) => <Faq key={f.q} q={f.q} open={i === 0}>{f.a}</Faq>)}</div>
        </div>
      </section>

      <Download />
    </>
  );
}
