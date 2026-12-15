import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import { SYLLABUS } from "../lib/data";
import { Faq } from "../components/ui";

export const metadata: Metadata = { title: "Program" };

export default function Programs() {
  return (
    <>
      <div className="wrap ph">
        <span className="kicker"><T k="n_prog">Program</T></span>
        <h1>One program. Everything included.</h1>
        <p className="lead">The Credit Advisor Program combines live mentoring, case practice and checkpoints. Fees and batch dates are shared when you enrol.</p>
      </div>
      <div className="wrap grid g3">
        <div className="card" style={{ border: "2px solid var(--cobalt)" }}><span className="tag">Main program</span><h3 style={{ marginTop: 16 }}>Credit Advisor Program</h3><p>Six modules taught live, with recordings, case practice and a checkpoint after each module.</p><Link className="btn primary" href="/enroll"><T k="j1">Join a batch</T></Link></div>
        <div className="card"><span className="tag">Included</span><h3 style={{ marginTop: 16 }}>Case Lab</h3><p>Realistic sample reports to analyse, with mentor feedback on your work.</p><Link className="btn ghost" href="/enroll">Get access</Link></div>
        <div className="card"><span className="tag">Included</span><h3 style={{ marginTop: 16 }}>Credit Saar App</h3><p>Classes, recordings and checkpoints on your Android phone.</p><Link className="btn ghost" href="/get-app">See the app</Link></div>
      </div>
      <div className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <span className="kicker">Syllabus</span>
          <h2>What each module covers</h2>
          <p className="note">Draft syllabus. Replace with your final version.</p>
          {SYLLABUS.map(([q, a], i) => <Faq key={q} q={q} open={i === 0}>{a}</Faq>)}
        </div>
      </div>
      <div className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <span className="kicker">Ways to learn</span>
          <h2>Study your way</h2>
          <div className="tw">
            <table>
              <thead><tr><th>Format</th><th>What you get</th><th>In the app</th></tr></thead>
              <tbody>
                <tr><td><b>Live sessions</b></td><td>Scheduled classes with mentors</td><td>Reminders and one-tap join</td></tr>
                <tr><td><b>Recordings</b></td><td>Replay any session</td><td>Resume where you stopped</td></tr>
                <tr><td><b><T k="c3t">Checkpoints</T></b></td><td>Short tests after each module</td><td>Take them on your phone</td></tr>
                <tr><td><b>Case Lab</b></td><td>Sample reports with feedback</td><td>Open anywhere</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
