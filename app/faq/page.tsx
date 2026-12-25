import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import T from "../components/T";
import Download from "../components/Download";
import JsonLd from "../components/JsonLd";
import { Arcs, LEARN_ART, Person, QuestionArt, TEACH_ART } from "../components/art";
import { Faq } from "../components/ui";
import { COURSE_PATH, FAQS } from "../lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about the CreditSaar course: what it teaches, whether it suits beginners, learning on your phone, certificates, support and credit score guarantees.",
};

const [ABOUT, BEGINNERS, PHONE, GUARANTEE, CERTIFICATE, SUPPORT] = FAQS;

const GROUPS: { id: string; title: string; items: { q: string; a: ReactNode }[] }[] = [
  {
    id: "course",
    title: "The course",
    items: [
      ABOUT,
      BEGINNERS,
      { q: "What topics does the course cover?", a: <><T>It runs from credit score basics to disputes, utilisation, loan planning and case studies.</T> <Link href={COURSE_PATH}><T>See all the course topics.</T></Link></> },
      { q: "How much does the full course cost?", a: <><T>You can begin with the free introduction. For the current course fee, please</T> <Link href="/contact"><T>contact us</T></Link>.</> },
    ],
  },
  {
    id: "app",
    title: "Learning in the app",
    items: [
      PHONE,
      SUPPORT,
      { q: "Which languages can I learn in?", a: "The app supports a learner language preference. Language availability depends on the content published for the course." },
    ],
  },
  {
    id: "results",
    title: "Scores and certificates",
    items: [
      GUARANTEE,
      { q: "What decides a credit score?", a: <><T>Payment history, how much limit you use, age of credit, mix of loans and recent applications.</T> <Link href="/blog/credit-score-basics"><T>Read the guide.</T></Link></> },
      CERTIFICATE,
    ],
  },
];

const GROUP_ART = [TEACH_ART[0], TEACH_ART[2], LEARN_ART[0]];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={{ "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <section className="hero home">
        <Arcs />
        <div className="wrap hero-in">
          <div>
            <h1><T k="faq_h">Common questions</T></h1>
            <p className="lead"><T>Clear answers about the course, the app, certificates and what to expect.</T></p>
            <div className="row">
              {GROUPS.map((g) => <a key={g.id} className="btn outline-w" href={`#${g.id}`}><T>{g.title}</T></a>)}
            </div>
          </div>
          <QuestionArt />
        </div>
      </section>

      <section className="sec">
        <div className="wrap faqs">
          {GROUPS.map((g, i) => (
            <section key={g.id} id={g.id}>
              <div className="faq-card"><div className="art">{GROUP_ART[i]}</div><h2><T>{g.title}</T></h2></div>
              <div>{g.items.map((f) => <Faq key={f.q} q={f.q}>{f.a}</Faq>)}</div>
            </section>
          ))}
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap still">
          <div className="faces">{[1, 4, 6].map((i) => <Person key={i} i={i} />)}</div>
          <div>
            <h2><T>Still have a question?</T></h2>
            <p className="lead"><T>Write to us, or raise a support ticket in the app if you are already learning.</T></p>
          </div>
          <Link className="btn primary" href="/contact"><T>Contact us</T></Link>
        </div>
      </section>

      <Download />
    </>
  );
}
