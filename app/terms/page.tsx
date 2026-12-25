import type { Metadata } from "next";
import Link from "next/link";
import Tbc from "../components/Tbc";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "The agreement between you and Credit Saar for our website, Android app and training program.",
};

export default function Terms() {
  return (
    <div className="wrap ph post legal" lang="en">
      <h1>Terms and Conditions</h1>
      <p className="meta">Last updated: <time dateTime="2026-12-09">Dec 9, 2026</time></p>
      <p>These terms are the agreement between you and Credit Saar for our website, our Android app, and our training program. Please read them before you enrol or use our services.</p>

      <h2 id="who-we-are-and-what-you-agree-to">1. Who we are and what you agree to</h2>
      <p>Credit Saar is operated by <strong>Optimystic Auxiliary Services Private Ltd</strong> (&quot;we&quot;, &quot;us&quot;), a company incorporated in India. &quot;You&quot; means anyone who visits our site, uses our app, or enrols in the program.</p>
      <p>By using our website or app, or by enrolling, you agree to these terms and to our <Link href="/privacy">Privacy Policy</Link>. If you do not agree, please do not use our services.</p>
      <p>To enrol you must be at least 18 years old, able to enter a legally binding contract in India, and give us accurate details.</p>

      <h2 id="the-program-your-account-and-the-app">2. The program, your account and the app</h2>
      <p><strong>The program.</strong> The Credit Advisor Program is a six-module course with live sessions, recordings, Case Lab practice and checkpoints. It is education and training only. We are not a credit bureau, a lender, or a government body.</p>
      <p><strong>Batches and schedules.</strong> Batch dates, timings and languages are confirmed when you enrol. We may reschedule a session, change a mentor, or update the syllabus where we reasonably need to. If we cannot give you access, <a href="#fees-payment-and-no-refund-policy">section 3</a> applies.</p>
      <p><strong>Your account.</strong> You are responsible for keeping your login private and for everything done through your account. Access is for you alone. Tell us at once if you think someone else is using it.</p>
      <p><strong>The Android app.</strong> We give you a personal, non-transferable licence to install and use the app for your own learning. You may not copy, reverse-engineer, modify or resell the app. App features and availability may change, and the app may need updates to keep working.</p>
      <p><strong>Availability.</strong> We try to keep the site and app running, but we do not promise they will be uninterrupted or error-free.</p>

      <h2 id="fees-payment-and-no-refund-policy">3. Fees, payment and no-refund policy</h2>
      <p><strong>Fees.</strong> The fee, any instalment plan, and applicable taxes (such as GST) are stated to you in writing before you pay. Fees are in Indian rupees. Our website forms do not take payment.</p>
      <p><strong>No refunds.</strong> The program is delivered as pre-recorded video lessons and course material, which we activate on your account as soon as your fee is received. Because access is given immediately and cannot be taken back, <strong>all fees are non-refundable once paid</strong>. This applies if you stop attending, do not finish, or change your mind. Please read the program details carefully before you pay.</p>
      <p><strong>Exceptions.</strong> We will correct a payment that was charged to you more than once, or that was taken without your access being activated. If we cannot activate your access within <Tbc>7</Tbc> days of your payment, we will either fix the problem or return the fee. Nothing in this section limits rights you have under Indian consumer law.</p>
      <p><strong>How to ask.</strong> For a payment problem, write to the Grievance Officer in <a href="#grievance-officer-and-contact">section 12</a> with your name, mobile number and payment reference. We will reply within <Tbc>7</Tbc> days. Any amount we owe you is paid to the original payment method within <Tbc>10</Tbc> working days.</p>
      <p><strong>No transfers.</strong> A seat cannot be transferred to another person without our written approval.</p>

      <h2 id="your-conduct-and-ethical-practice">4. Your conduct and ethical practice</h2>
      <p>Credit Saar teaches honest practice. When you use our services, and when you work with clients using what you learn, you agree to the following.</p>
      <ul>
        <li><strong>Dispute only inaccurate information.</strong> Accurate negative history, such as a genuine late payment, cannot be removed and must never be disputed as if it were an error.</li>
        <li><strong>Never guarantee outcomes.</strong> Do not promise any client a score change, loan approval or timeline.</li>
        <li><strong>No false or fabricated documents.</strong> Do not create, alter or submit fake statements, closure letters or identity papers.</li>
        <li><strong>Get consent.</strong> Get a client&apos;s written permission before you access or handle their credit report, and protect their data.</li>
        <li><strong>Be truthful about us.</strong> Do not claim Credit Saar certifies, licenses or guarantees you, or that you are a bureau or lender, unless we have told you in writing you may.</li>
        <li><strong>Respect others.</strong> Be courteous to mentors, staff and other learners. No harassment, abuse, hate speech or spam.</li>
        <li><strong>Keep the platform safe.</strong> Do not attempt to break into, overload, scrape or interfere with the site or app, or use it for anything unlawful.</li>
      </ul>
      <p><strong>No recording or sharing.</strong> Do not record, screenshot, copy, download or share live sessions, recordings, case files or other course material, and do not share your login. These are for your own learning only.</p>

      <h2 id="intellectual-property-and-your-submissions">5. Intellectual property and your submissions</h2>
      <p><strong>Ours.</strong> The Credit Saar name, logo, website, app, lessons, recordings, case files, checkpoints and all other course material belong to us or our licensors. You may use them only for your own learning. You may not copy, sell, publish, adapt or teach from them without our written permission.</p>
      <p><strong>Yours.</strong> You keep ownership of what you submit, such as case work and questions. You give us a limited licence to use it to run the program, give you feedback, and fix or improve our services. If we want to use your work or name publicly, such as in a testimonial, we will ask you first.</p>
      <p><strong>Third-party names.</strong> TransUnion CIBIL, Experian, Equifax and CRIF High Mark are names of their respective owners. We use them only to describe the subject we teach. We are not affiliated with or endorsed by them.</p>

      <h2 id="no-guarantees-and-limits-on-our-liability">6. No guarantees, and limits on our liability</h2>
      <p><strong>No guarantee of results.</strong> We provide education and training. We do not guarantee any change to a credit score, any loan approval, any job, or any income. What you earn or achieve depends on you, your clients, and lenders and bureaus we do not control.</p>
      <p><strong>Examples are illustrations.</strong> Scores, reports, case files and the score simulator on our site and app are teaching examples. They are not real people and do not show how any credit bureau calculates a score.</p>
      <p><strong>Information, not advice.</strong> Our content is general education. It is not legal, financial or credit advice for any particular person.</p>
      <p><strong>Our liability.</strong> To the extent the law allows, we are not liable for indirect or consequential loss, or for loss of income, profit or opportunity. Our total liability for any claim relating to the program is limited to the fees you paid us for it. Nothing in these terms limits liability that cannot be limited by law, including your rights as a consumer.</p>
      <p><strong>Your responsibility.</strong> You agree to compensate us for loss we suffer because you broke these terms or the law, including by making false promises to clients or submitting false documents.</p>

      <h2 id="suspension-and-termination">7. Suspension and termination</h2>
      <p>We may suspend or end your access, with a warning where possible, if you break these terms, share your login or course material, misuse the site or app, or act unlawfully. You may stop using our services at any time. No refund is due if we end your access for breaking these terms.</p>
      <p>Sections that by their nature should continue after access ends, such as intellectual property, liability and disputes, stay in force.</p>

      <h2 id="privacy">8. Privacy</h2>
      <p>We handle your personal data as described in our <Link href="/privacy">Privacy Policy</Link>, which forms part of these terms.</p>

      <h2 id="links-and-third-party-services">9. Links and third-party services</h2>
      <p>Our site and app may link to or use third-party services, such as Google Play or video-class tools. Their own terms apply, and we are not responsible for them.</p>

      <h2 id="changes-to-these-terms">10. Changes to these terms</h2>
      <p>We may update these terms when our services or the law change. The date at the top shows the latest version. If a change is significant, we will tell you on the site or app, or by message. Using our services after a change takes effect means you accept it. A change does not alter the fee or refund terms of a batch you have already enrolled in.</p>

      <h2 id="governing-law-and-disputes">11. Governing law and disputes</h2>
      <p>These terms are governed by the laws of India. If you have a concern, please contact our Grievance Officer first so we can try to resolve it. If we cannot, the courts at <strong>Faridabad, Haryana</strong> have jurisdiction, without limiting any rights you have as a consumer under Indian law to approach a consumer forum.</p>
      <p>If any part of these terms is found unenforceable, the rest stays in force. These terms and our <Link href="/privacy">Privacy Policy</Link> are our whole agreement with you about the services.</p>

      <h2 id="grievance-officer-and-contact">12. Grievance Officer and contact</h2>
      <p>For questions, complaints, refund requests or data requests, write to:</p>
      <div className="card">
        <p><strong>Grievance Officer:</strong> Nitin Verma</p>
        <p><strong>Email:</strong> <a href="mailto:nitinv@creditsaar.com">nitinv@creditsaar.com</a></p>
        <p><strong>Phone:</strong> <a href="tel:+919717164500">9717164500</a></p>
        <p><strong>Company:</strong> Optimystic Auxiliary Services Private Ltd</p>
      </div>
    </div>
  );
}
