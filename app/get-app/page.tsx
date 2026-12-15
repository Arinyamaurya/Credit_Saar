import type { Metadata } from "next";
import T from "../components/T";
import Phones from "../components/Phones";
import LeadForm from "../components/LeadForm";
import { PlayBadge } from "../components/ui";

export const metadata: Metadata = { title: "Android App" };

const FEATURES: [string, string, string?][] = [
  ["Live sessions", "One-tap join and a reminder before every class."],
  ["Recordings", "Replay any session and resume where you stopped."],
  ["Checkpoints", "Quick tests with instant results.", "c3t"],
  ["Case Lab", "Work through sample reports on your phone."],
  ["Batch updates", "Hear first about new batches and schedule changes."],
  ["Ask a mentor", "Send a question to the team from inside the app."],
];

export default function GetApp() {
  return (
    <>
      <div className="wrap ph">
        <span className="kicker"><T k="a_k">Credit Saar for Android</T></span>
        <h1>Your class, wherever you are</h1>
        <p className="lead">Join live sessions, replay lessons, take checkpoints and open case files from one app.</p>
        <div className="row">
          <PlayBadge />
          <a className="btn ghost" href="#app-waitlist">Get launch alerts</a>
        </div>
        <p className="meta" style={{ marginTop: 14 }}>Link points to the Play Store; replace with the final listing URL.</p>
      </div>
      <div className="wrap">
        <div className="appb" style={{ gridTemplateColumns: "1fr" }}><Phones wide /></div>
      </div>
      <div className="sec" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <span className="kicker">Inside the app</span>
          <h2>Made for busy learners</h2>
          <div className="grid g3" style={{ marginTop: 28 }}>
            {FEATURES.map(([t, d, k]) => (
              <div className="card" key={t}><h3>{k ? <T k={k}>{t}</T> : t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </div>
      <div className="sec" id="app-waitlist" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <div className="card formcard" style={{ maxWidth: 720 }}>
            <h2 style={{ fontSize: "2rem" }}>Get a message when the app is live</h2>
            <LeadForm>
              <div className="two">
                <label htmlFor="w-name"><span><T k="l_name">Full name</T></span><input id="w-name" required autoComplete="name" /></label>
                <label htmlFor="w-mob"><span><T k="l_mob">Mobile number</T></span><input id="w-mob" inputMode="tel" required autoComplete="tel" /></label>
              </div>
              <button className="btn primary" type="submit" style={{ justifySelf: "start" }}>Notify me</button>
            </LeadForm>
          </div>
        </div>
      </div>
    </>
  );
}
