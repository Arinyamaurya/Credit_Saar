import Link from "next/link";
import T from "./components/T";
import Simulator from "./components/Simulator";
import Curriculum from "./components/Curriculum";
import Phones from "./components/Phones";
import { ArrowIcon, CheckIcon, Faq, PlayBadge } from "./components/ui";
import { QR_PATH } from "./lib/qr-path";

const MARQUEE = ["Report reading", "TransUnion CIBIL", "Experian", "Equifax", "CRIF High Mark", "Dispute drafting", "Score factors", "Lender rules", "Client counselling", "Responsible practice"];

const ico = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export default function Home() {
  return (
    <>
      {/* HERO */}
      <div className="hero">
        <div className="wrap">
          <div className="top">
            <div>
              <span className="pill-note"><i>NEW</i><span><T k="pill">Learn on the Credit Saar Android app</T></span></span>
              <h1><span><T k="h1a">Become the credit advisor people</T></span> <mark><T k="h1b">trust.</T></mark></h1>
              <p className="lead"><T k="lead">A loan rejected over a credit report mistake can change someone&apos;s plans. Credit Saar trains you to read reports, fix genuine errors and guide people to healthier credit.</T></p>
              <div className="row">
                <Link className="btn primary" href="/enroll"><span><T k="n_enroll">Enroll Now</T></span> <ArrowIcon /></Link>
                <Link className="btn ghost" href="/programs"><T k="see">See how it works</T></Link>
              </div>
              <div className="row" style={{ marginTop: 22 }}><PlayBadge label="Get the Credit Saar app on Google Play" /></div>
              <div className="proof">
                <span><CheckIcon /><span><T k="p1">Live mentors</T></span></span>
                <span><CheckIcon /><span><T k="p2">Case practice</T></span></span>
                <span><CheckIcon /><span><T k="p3">Android app</T></span></span>
              </div>
            </div>

            <div className="fx" aria-label="Product preview">
              <div className="gl dashc">
                <div className="dh"><b>Case Lab · Report review</b><span className="chip b">Sample</span></div>
                <div className="ringrow">
                  <svg viewBox="0 0 120 120" width="108" height="108" role="img" aria-label="Sample score 742">
                    <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6bff" /><stop offset="1" stopColor="#22d3ee" /></linearGradient></defs>
                    <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="11" />
                    <circle cx="60" cy="60" r="50" fill="none" stroke="url(#rg)" strokeWidth="11" strokeLinecap="round" strokeDasharray="314" strokeDashoffset="70" transform="rotate(-90 60 60)" />
                    <text x="60" y="68" textAnchor="middle" fontFamily="Sora,sans-serif" fontWeight="700" fontSize="28" fill="#fff">742</text>
                  </svg>
                  <div><div className="big">Credit score</div><small>Range 300–900</small><span className="chip g" style={{ marginTop: 8 }}>Good</span></div>
                </div>
                <svg className="spark" viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
                  <defs><linearGradient id="sf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22d3ee" stopOpacity=".4" /><stop offset="1" stopColor="#22d3ee" stopOpacity="0" /></linearGradient></defs>
                  <path d="M0 56 L40 50 L80 53 L120 38 L160 41 L200 24 L240 20 L300 6 L300 70 L0 70Z" fill="url(#sf)" />
                  <path d="M0 56 L40 50 L80 53 L120 38 L160 41 L200 24 L240 20 L300 6" fill="none" stroke="#5fd4ff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                </svg>
                <div className="irow"><div><b>Duplicate account entry</b><small>Task: verify and prepare dispute</small></div><span className="chip w">Review</span></div>
                <div className="irow"><div><b>Closed loan shown as open</b><small>Task: collect closure proof</small></div><span className="chip r">Error</span></div>
                <p className="dis">Illustrative example, not a real person.</p>
              </div>
              <div className="gl float"><i><CheckIcon /></i><div><b>Dispute drafted</b>Checkpoint 4 cleared</div></div>
              <div className="ccard"><div className="t1"><span>Credit Saar</span><span className="chipv" /></div><div className="no">•••• •••• 2026</div><div className="t3"><span>CREDIT ADVISOR PROGRAM</span><span>LEARNER</span></div></div>
            </div>
          </div>
        </div>
        <div className="marq" aria-hidden="true">
          <div>{[...MARQUEE, ...MARQUEE].map((m, i) => <span key={i}>{m}</span>)}</div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="sec">
        <div className="wrap">
          <span className="kicker"><T k="w_k">The Credit Saar way</T></span>
          <h2 style={{ maxWidth: "18ch" }}><T k="w_h">Learn the job, not just the theory</T></h2>
          <p className="lead" style={{ marginBottom: 40 }}><T k="w_l">Every part of the program is built around real client situations.</T></p>
          <div className="fb">
            <div className="c c1"><div className="ico"><svg {...ico}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg></div><h3><T k="c1t">Mentors who teach live</T></h3><p><T k="c1b">Ask questions in every session and see each idea worked on a real-format report.</T></p></div>
            <div className="c c2"><div className="ico"><svg {...ico}><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 13h7M9 17h7" /></svg></div><h3><T k="c2t">Case files to practise on</T></h3><p><T k="c2b">Work through realistic reports and get feedback before your first client.</T></p></div>
            <div className="c c3"><div className="ico"><svg {...ico}><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h9" /></svg></div><h3><T k="c3t">Checkpoints</T></h3><p><T k="c3b">Short tests after each module show what to revisit.</T></p></div>
            <div className="c c4"><div className="ico"><svg {...ico}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg></div><h3><T k="c4t">Responsible by design</T></h3><p><T k="c4b">Know what you can honestly promise, and what you never should.</T></p></div>
            <div className="c c5"><div className="ico"><svg {...ico}><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg></div><h3><T k="c5t">A pocket classroom</T></h3><p><T k="c5b">Classes, lessons and checkpoints in the Android app.</T></p></div>
            <div className="c c6"><div><h3><T k="c6t">No finance background needed</T></h3><p><T k="c6b">We begin with the basics and teach in your own language.</T></p></div><Link className="btn white" href="/enroll"><T k="start">Get started</T></Link></div>
          </div>
        </div>
      </div>

      {/* SIMULATOR */}
      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap"><Simulator /></div>
      </div>

      {/* CURRICULUM */}
      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="kicker"><T k="u_k">What you will study</T></span>
          <h2><T k="u_h">Six modules from first report to first client</T></h2>
          <p className="note">Draft curriculum. Replace with your final syllabus.</p>
          <Curriculum />
        </div>
      </div>

      {/* JOURNEY */}
      <div className="sec" style={{ background: "rgba(255,255,255,.025)", borderBlock: "1px solid var(--line)" }}>
        <div className="wrap">
          <span className="kicker"><T k="j_k">How it works</T></span>
          <h2 style={{ marginBottom: 32 }}><T k="j_h">Your learning journey</T></h2>
          <div className="path">
            <div><h3><T k="j1">Join a batch</T></h3><p>Tell us about yourself and pick a language and schedule.</p></div>
            <div><h3><T k="j2">Attend and revisit</T></h3><p>Learn live with mentors, then replay any lesson.</p></div>
            <div><h3><T k="j3">Work real cases</T></h3><p>Solve sample reports and clear each checkpoint.</p></div>
            <div><h3><T k="j4">Start advising</T></h3><p>Take your skills to clients, with support behind you.</p></div>
          </div>
        </div>
      </div>

      {/* APP BANNER */}
      <div className="sec">
        <div className="wrap">
          <div className="appb">
            <div>
              <span className="kicker"><T k="a_k">Credit Saar for Android</T></span>
              <h2><T k="a_h">Study on the bus, revise at lunch</T></h2>
              <p><T k="a_p">Your classes, recordings, checkpoints and case files, always in sync.</T></p>
              <div className="row">
                <PlayBadge />
                <Link className="btn outline-w" href="/get-app"><T k="a_b">App features</T></Link>
              </div>
            </div>
            <Phones />
          </div>
        </div>
      </div>

      {/* FAQ TEASER */}
      <div className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap grid g2" style={{ gap: 56, alignItems: "start" }}>
          <div>
            <span className="kicker"><T k="q_k">Before you join</T></span>
            <h2><T k="q_h">What people ask us first</T></h2>
            <Link className="btn ghost" href="/faq"><T k="q_b">All questions</T></Link>
          </div>
          <div>
            <Faq q="What will I actually do as a credit advisor?">Read a client&apos;s credit report, find entries that are wrong, raise disputes with proof, and explain simple habits that improve their profile.</Faq>
            <Faq q="Can you erase a genuine late payment?">No. Only wrong information can be corrected. We train you to say this clearly to clients.</Faq>
            <Faq q="Is this suitable if I am new to finance?">Yes. Module 1 starts from zero.</Faq>
            <Faq q="Can I study from my phone?">Yes, through the <Link href="/get-app"><T k="p3">Android app</T></Link>.</Faq>
          </div>
        </div>
      </div>

      {/* DOWNLOAD CTA */}
      <div className="wrap">
        <div className="cta cta2">
          <div className="ctat">
            <h2><T k="z_h">Download the Credit Saar app</T></h2>
            <p><T k="z_p">Scan the QR code or tap Google Play to start learning on your phone.</T></p>
            <div className="row"><PlayBadge label="Get the Credit Saar app on Google Play" /><Link className="btn outline-w" href="/enroll"><T k="n_enroll">Enroll Now</T></Link></div>
          </div>
          <div className="qrcard">
            <div className="qrbox">
              <svg className="qrsvg" role="img" aria-label="QR code to download the Credit Saar Android app" shapeRendering="crispEdges" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 29 29">
                <path stroke="#050d26" d={QR_PATH} />
              </svg>
            </div>
            <b><T k="z_scan">Scan to download</T></b>
            <small>Android</small>
          </div>
        </div>
      </div>
    </>
  );
}
