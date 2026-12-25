import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import Download from "../components/Download";
import LeadForm from "../components/LeadForm";
import Phones from "../components/Phones";
import { PlayBadge } from "../components/ui";
import { APP_FEATURES, COURSE_PATH } from "../lib/data";

export const metadata: Metadata = {
  title: "Credit Education App for Android",
  description:
    "Guided video lessons, saved progress, case studies, a certificate journey and in-app support. See everything in the CreditSaar credit education app.",
};

export default function GetApp() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <h1><T>Learn credit from your phone</T></h1>
            <p className="lead"><T>Video lessons, practical case studies, progress tracking and learner support in one easy-to-use app.</T></p>
            <div className="row">
              <PlayBadge label="Get the CreditSaar app on Google Play" />
              <Link className="btn ghost" href={COURSE_PATH}><T>See what the course covers</T></Link>
            </div>
          </div>
          <Phones />
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <h2><T>What is in the app</T></h2>
          <dl className="feat cols">
            {APP_FEATURES.map(([t, d]) => <div key={t}><dt><T>{t}</T></dt><dd><T>{d}</T></dd></div>)}
          </dl>
        </div>
      </section>

      <section className="sec tint" id="app-waitlist">
        <div className="wrap split">
          <div>
            <h2><T>Get launch alerts</T></h2>
            <p><T>Leave your number and we will message you when the app is live.</T></p>
          </div>
          <div className="card formcard">
            <LeadForm>
              <div className="two">
                <label htmlFor="w-name"><span><T k="l_name">Full name</T></span><input id="w-name" required autoComplete="name" /></label>
                <label htmlFor="w-mob"><span><T k="l_mob">Mobile number</T></span><input id="w-mob" inputMode="tel" required autoComplete="tel" /></label>
              </div>
              <button className="btn primary" type="submit"><T>Notify me</T></button>
            </LeadForm>
          </div>
        </div>
      </section>

      <Download />
    </>
  );
}
