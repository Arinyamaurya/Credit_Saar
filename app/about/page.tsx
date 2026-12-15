import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <div className="wrap ph">
        <span className="kicker">About Credit Saar</span>
        <h1>A practical school for <mark>credit advisors</mark></h1>
        <p className="lead">A rejected loan can change someone&apos;s plans. We train people to help, with accuracy and honesty.</p>
      </div>
      <div className="wrap grid g3">
        <div className="card"><h3>Learn by doing</h3><p>You spend more time on case files than on slides, because that is how the skill is built.</p></div>
        <div className="card"><h3>Honest advice only</h3><p>You will learn to fix genuine mistakes and to be upfront about what cannot be changed.</p></div>
        <div className="card"><h3>Mentors on call</h3><p>Stuck on a report? Our mentors and support team are a message away.</p></div>
      </div>
      <div className="wrap" style={{ marginTop: 22 }}>
        <div className="card" style={{ background: "linear-gradient(135deg,rgba(47,107,255,.55),rgba(34,211,238,.15))", borderColor: "rgba(95,212,255,.35)", padding: 44 }}>
          <span className="kicker" style={{ color: "var(--sky)" }}>Our name</span>
          <h2 style={{ color: "#fff" }}>Why &quot;Saar&quot;?</h2>
          <p style={{ color: "#d6e4ff", fontSize: "1.15rem", maxWidth: "56ch" }}>Saar means essence. Credit can feel complicated, so we cut to what matters and teach it in the order you will need it.</p>
          <Link className="btn white" href="/programs">Explore the program</Link>
        </div>
      </div>
    </>
  );
}
