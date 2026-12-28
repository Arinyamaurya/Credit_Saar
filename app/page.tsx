import Image from "next/image";
import Link from "next/link";
import T from "./components/T";
import { Certificate } from "./components/art";
import Download from "./components/Download";
import HandPhone from "./components/HandPhone";
import Qr from "./components/Qr";
import ReportReader from "./components/ReportReader";
import Simulator from "./components/Simulator";
import Topics from "./components/Topics";
import { Faq, PlayBadge } from "./components/ui";
import { APP_FEATURES, AUDIENCE, COURSE_PATH, FAQS, LEARN, NO_GUARANTEE, OUTCOMES } from "./lib/data";
import { HERO, HOME, LEARN_PHOTOS, PEOPLE_PHOTOS } from "./photos";

export default function Home() {
  return (
    <>
      <section className="hero home shot">
        <div className="wrap hero-in">
          <div>
            <h1>
              <span><T k="h1x">Understand credit.</T></span>{" "}
              <span><T k="h1y">Make better decisions.</T></span>{" "}
              <span><T k="h1z">Build confidence.</T></span>
            </h1>
            <p className="lead"><T k="lead2">CreditSaar is a practical credit education app. Learn about credit scores, credit reports, repayment behaviour and responsible borrowing through guided video lessons and real-world case studies.</T></p>
            <div className="row">
              <PlayBadge label="Get the CreditSaar app on Google Play" />
              <Link className="btn outline-w" href={COURSE_PATH}><T k="see2">See what the course covers</T></Link>
            </div>
            <p className="meta"><T k="free">Start with the free introduction.</T></p>
            <Qr />
          </div>
          <div className="hero-side">
            <div className="hero-photo"><Image src={HERO} alt="" preload placeholder="blur" sizes="(max-width: 1199px) 100vw, 64vw" /></div>
            <ReportReader />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="intro">
            <h2><T k="why_h">Why learn about credit?</T></h2>
            <p className="lead"><T k="why_p">Your credit profile can influence how lenders assess applications for loans and credit cards. Yet many people do not know how scores are calculated, what a credit report contains, or how repayment affects future borrowing.</T></p>
          </div>
          <h3><T k="learn_h">With CreditSaar you can understand</T></h3>
          <ul className="tiles pics">
            {LEARN.map((x, i) => <li key={x}><div className="art"><Image src={LEARN_PHOTOS[i]} alt="" placeholder="blur" sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 430px" /></div><p><T>{x}</T></p></li>)}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap"><Simulator /></div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head">
            <h2><T k="top_h">What the course covers</T></h2>
            <Link className="btn ghost" href={COURSE_PATH}><T k="top_b">About the course</T></Link>
          </div>
          <Topics />
        </div>
      </section>

      <section className="sec deep">
        <div className="wrap split mid">
          <HandPhone />
          <div>
            <h2><T k="app_h">One clear path, on your phone</T></h2>
            <dl className="feat">
              {APP_FEATURES.map(([t, d]) => (
                <div key={t}><dt><T>{t}</T></dt><dd><T>{d}</T></dd></div>
              ))}
            </dl>
            <Link className="btn outline-w" href={COURSE_PATH}><T k="see2">See what the course covers</T></Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap people">
          <h2><T k="who_h">Who is CreditSaar for?</T></h2>
          {AUDIENCE.map((x, i) => <div className="person" key={x}><Image src={PEOPLE_PHOTOS[i]} alt="" placeholder="blur" sizes="140px" /><p><T>{x}</T></p></div>)}
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap split mid">
          <div className="certpic">
            <Image src={HOME} alt="" placeholder="blur" sizes="(max-width: 860px) 100vw, 520px" />
            <Certificate />
          </div>
          <div>
            <h2><T k="out_h">What you can expect after the course</T></h2>
            <p className="lead"><T k="out_p">You should be better prepared to:</T></p>
            <ul className="ticks">{OUTCOMES.map((x) => <li key={x}><T>{x}</T></li>)}</ul>
          </div>
        </div>
        <div className="wrap"><p className="promise"><T>{NO_GUARANTEE}</T></p></div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <h2><T k="faq_h">Common questions</T></h2>
            <div className="ask">
              <p className="msg"><T>Is CreditSaar suitable for beginners?</T></p>
              <p className="msg me"><T>Yes. The course begins with credit fundamentals.</T></p>
              <div className="row">
                <Link className="btn primary" href="/faq"><T k="q_b">All questions</T></Link>
                <Link className="btn ghost" href="/contact"><T k="n_contact">Contact us</T></Link>
              </div>
            </div>
          </div>
          <div>{FAQS.filter((_, i) => i !== 1).map((f) => <Faq key={f.q} q={f.q}>{f.a}</Faq>)}</div>
        </div>
      </section>

      <Download />
    </>
  );
}
