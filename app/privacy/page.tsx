import type { Metadata } from "next";
import T from "../components/T";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What personal data Credit Saar collects, why we use it, who sees it, and the choices you have.",
};

/** A value the policy still leaves open. Replace each one with the confirmed value before launch. */
function Tbc({ children }: { children: string }) {
  return <strong className="tbc">[{children}]</strong>;
}

export default function Privacy() {
  return (
    <div className="wrap ph post legal">
      <h1><T k="pp">Privacy Policy</T></h1>
      <p className="meta">Last updated: <time dateTime="2026-12-09">Dec 9, 2026</time></p>
      <p>This policy explains what personal data Credit Saar collects, why we use it, who sees it, and the choices you have. It applies to our website, our Android app, and our calls, messages and live classes.</p>

      <h2 id="who-we-are">1. Who we are</h2>
      <p>Credit Saar (&quot;we&quot;, &quot;us&quot;) is operated by <strong>Optimystic Auxiliary Services Private Ltd</strong>, India. We provide training for people who want to work as credit advisors. We are not a credit bureau, a lender or a government body.</p>
      <p>For the purposes of India&apos;s Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;), we are the &quot;Data Fiduciary&quot; for the personal data described below. You are the &quot;Data Principal&quot;.</p>
      <p>By using our website or app, or by submitting a form, you confirm you have read this policy. Where the law requires your consent, we ask for it separately before we collect your data.</p>

      <h2 id="data-we-collect">2. Personal data we collect</h2>
      <p>We collect only what we need to run the program.</p>
      <div className="tw">
        <table>
          <thead>
            <tr><th scope="col">Where</th><th scope="col">What we collect</th></tr>
          </thead>
          <tbody>
            <tr><td>Enrolment form</td><td>Full name, mobile number, email, profession, preferred language, state, city</td></tr>
            <tr><td>Contact form</td><td>Full name, mobile number, subject, and the message you write</td></tr>
            <tr><td>App launch alert form</td><td>Full name, mobile number</td></tr>
            <tr><td>Android app and learner account</td><td>Account details, class attendance, recording playback progress, checkpoint answers and scores, Case Lab work and mentor feedback, questions sent to mentors</td></tr>
            <tr><td>Calls and messages with us</td><td>Details you share, and a record of the contact</td></tr>
            <tr><td>Automatically, on site and app</td><td>Device type, operating system, app version, IP address, pages or screens viewed, crash logs</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Please do not send us real clients&apos; credit reports or identity documents</strong> through the forms or Case Lab unless a mentor asks you to. Use the sample cases we provide. If you do share a third party&apos;s data with us, you confirm you have their consent to do so.</p>
      <p>We do not ask for your credit score, Aadhaar or PAN number, or bank or card details through our website forms. Our forms do not take payment.</p>

      <h2 id="why-we-use-it">3. Why we use your data, and your consent</h2>
      <p>We process your personal data only for the purposes below, and only with your consent or where the law allows.</p>
      <ul>
        <li><strong>Enrolment and admissions:</strong> to call you with batch dates, fees and payment options, and to confirm your place.</li>
        <li><strong>Delivering the program:</strong> to give you app access, run live classes, track progress, mark checkpoints and give Case Lab feedback.</li>
        <li><strong>Support:</strong> to answer questions you send through the contact form, the app or by phone.</li>
        <li><strong>Service messages:</strong> to send class reminders, schedule changes and app notifications you need to attend.</li>
        <li><strong>Marketing (optional):</strong> to tell you about new batches or offers. We ask for this consent separately, and you can say no without losing access to the program.</li>
        <li><strong>Improving our services:</strong> to fix bugs, understand which lessons help most, and keep the site and app secure.</li>
        <li><strong>Legal duties:</strong> to keep records, handle disputes, and respond to lawful requests from authorities.</li>
      </ul>
      <p><strong>How consent works.</strong> Our forms carry a consent tick-box and a link to this policy. You can withdraw consent at any time by writing to the contact in <a href="#your-rights">section 9</a>. Withdrawing is as easy as giving consent. It does not affect what we did before you withdrew. If you withdraw consent we need to run the program, we may no longer be able to provide it, and we will tell you so.</p>
      <p>We do not sell your personal data. We do not use it to make decisions about you by automated means alone.</p>

      <h2 id="sharing">4. Who we share your data with</h2>
      <p>We share personal data only with people who need it to serve you, and only for the purposes in <a href="#why-we-use-it">section 3</a>.</p>
      <ul>
        <li><strong>Our mentors and admissions team</strong>, who see the details needed to teach and support you.</li>
        <li><strong>Service providers</strong> who work on our behalf under written agreements: website and app hosting, SMS, email or WhatsApp messaging, video-class tools, analytics and crash reporting, and payment processors once we take payments.</li>
        <li><strong>Professional advisers</strong>, such as auditors and lawyers, under a duty of confidentiality.</li>
        <li><strong>Authorities and courts</strong>, where the law requires it or to protect our rights.</li>
        <li><strong>A buyer or successor</strong>, if our business is sold or merged. We will tell you and the same protections will apply.</li>
      </ul>
      <p>We do not share your data with credit bureaus, lenders or other training providers for their own marketing.</p>
      <p>Our forms are not live yet. Before launch we will list the actual providers we use here: <Tbc>list of providers and what each does</Tbc>.</p>

      <h2 id="cookies">5. Cookies, fonts and analytics</h2>
      <p>Our website uses a small amount of browser storage to remember your chosen language. We may also use analytics tools to count visits and find broken pages.</p>
      <p>Our pages load fonts from Google Fonts, which means your browser sends your IP address to Google when a page opens. If we move to self-hosted fonts, this will stop.</p>
      <p>Optional cookies, such as analytics or advertising, are switched on only after you accept them in the cookie banner. You can change your choice later, and you can block cookies in your browser settings. The site still works without them.</p>
      <p>The Android app may use a device or advertising identifier for analytics and crash reports. You can limit this in your phone&apos;s settings.</p>

      <h2 id="retention">6. How long we keep your data</h2>
      <div className="tw">
        <table>
          <thead>
            <tr><th scope="col">Data</th><th scope="col">How long we keep it</th></tr>
          </thead>
          <tbody>
            <tr><td>Enquiries and contact messages</td><td>12 months after our last contact with you, unless you enrol</td></tr>
            <tr><td>Enrolment and learner records</td><td>For the length of the program and <Tbc>24</Tbc> months after it ends</td></tr>
            <tr><td>Fee and invoice records</td><td>As long as tax and accounting law requires</td></tr>
            <tr><td>App analytics and crash logs</td><td><Tbc>12</Tbc> months</td></tr>
            <tr><td>Recordings of live classes</td><td><Tbc>Period</Tbc>, then deleted</td></tr>
          </tbody>
        </table>
      </div>
      <p>When the period ends, or when you ask us to delete your data and no law requires us to keep it, we delete or anonymise it.</p>

      <h2 id="security">7. How we protect your data</h2>
      <p>We use access controls, encrypted connections (HTTPS), and limits on who can open learner records. Our service providers must protect your data too. No system is perfectly secure, so we cannot promise absolute security.</p>
      <p>If a personal data breach affects you, we will tell you and the Data Protection Board of India as the law requires, and explain what happened and what you can do.</p>

      <h2 id="outside-india">8. Data stored outside India</h2>
      <p>Some of our providers may store or process data on servers outside India. We will transfer data abroad only where Indian law permits, and we will require the provider to protect it.</p>

      <h2 id="your-rights">9. Your rights and how to reach us</h2>
      <p>Under the DPDP Act you have the right to:</p>
      <ul>
        <li>ask for a summary of the personal data we hold about you and how we use it;</li>
        <li>ask us to correct inaccurate data or complete missing data;</li>
        <li>ask us to delete your data when it is no longer needed;</li>
        <li>withdraw your consent at any time;</li>
        <li>make a complaint to us, and then to the Data Protection Board of India if we do not resolve it;</li>
        <li>nominate another person to exercise these rights for you if you die or cannot act.</li>
      </ul>
      <p>To use any of these rights, write to our Grievance Officer below. We may ask you to confirm your identity first. We aim to reply within <Tbc>7</Tbc> days and to resolve complaints within <Tbc>30</Tbc> days.</p>
      <div className="card">
        <p><strong>Grievance Officer:</strong> Nitin Verma</p>
        <p><strong>Email:</strong> <a href="mailto:nitinv@creditsaar.com">nitinv@creditsaar.com</a></p>
        <p><strong>Phone:</strong> <a href="tel:+919717164500">9717164500</a></p>
      </div>

      <h2 id="children">10. Children</h2>
      <p>Our program is for people aged 18 and over. We do not knowingly collect data from anyone under 18. If you think a child has given us their data, write to us and we will delete it.</p>

      <h2 id="changes">11. Changes to this policy</h2>
      <p>We may update this policy when our services or the law change. The date at the top shows the latest version. For significant changes, we will tell you on the site or app, or by message, before they take effect.</p>
    </div>
  );
}
