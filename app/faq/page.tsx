import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import { Faq } from "../components/ui";
import { FAQS } from "../lib/data";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <div className="wrap ph"><span className="kicker"><T k="faq">FAQ</T></span><h1>Your questions, answered</h1></div>
      <div className="wrap" style={{ maxWidth: 860 }}>
        {FAQS.map((f) => <Faq key={f.q} q={f.q}>{f.a}</Faq>)}
        <Faq q="What decides a credit score?">Payment history, how much limit you use, age of credit, mix of loans and recent applications. <Link href="/blog/credit-score-basics">Read the guide.</Link></Faq>
        <Faq q="How much does it cost?">Admissions shares fees and batch dates once you <Link href="/enroll">send an enrolment request</Link>.</Faq>
        <Faq q="Can I study from my phone?">Yes, through the <Link href="/get-app"><T k="p3">Android app</T></Link>.</Faq>
        <Faq q="Which languages do you teach in?">Pick English or Hindi when you enrol.</Faq>
      </div>
    </>
  );
}
