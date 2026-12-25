import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer and No-Guarantee Statement",
  description:
    "Credit Saar provides education and training only, and does not guarantee any change to a credit score, loan approval, job or income.",
};

export default function Disclaimer() {
  return (
    <div className="wrap ph post legal" lang="en">
      <h1>Disclaimer and No-Guarantee Statement</h1>
      <p className="meta">Last updated: <time dateTime="2026-12-09">Dec 9, 2026</time></p>
      <p><strong>Credit Saar provides education and training only. We do not guarantee any change to a credit score, any loan approval, any job, or any income.</strong> Please read this statement before you use our website or app, or enrol in our program.</p>

      <h2 id="who-we-are-and-what-we-are-not">1. Who we are, and what we are not</h2>
      <p>Credit Saar is operated by <strong>Optimystic Auxiliary Services Private Ltd</strong> (&quot;we&quot;, &quot;us&quot;). We train people who want to work as credit advisors.</p>
      <p>We are <strong>not</strong>:</p>
      <ul>
        <li>a credit information company or credit bureau, and we are not connected with TransUnion CIBIL, Experian, Equifax or CRIF High Mark;</li>
        <li>a bank, a non-banking finance company, a lender or a loan agent;</li>
        <li>a government body, a regulator, or an agency approved by one;</li>
        <li>a law firm, or a provider of legal, tax or financial advice.</li>
      </ul>
      <p>Completing our program does not give you a licence, certificate of authority or approval from any bureau, lender or regulator unless we tell you so in writing.</p>

      <h2 id="no-guarantee-of-results">2. No guarantee of results</h2>
      <p>We do not promise, and nobody acting for us may promise, any of the following:</p>
      <ul>
        <li><strong>Credit score:</strong> that your score, or any client&apos;s score, will rise, or rise by any amount or within any time.</li>
        <li><strong>Corrections:</strong> that a bureau or lender will accept a dispute, correct an entry or respond within a set time. Only wrong information can be corrected, and the decision is theirs.</li>
        <li><strong>Loans and cards:</strong> that any loan, card or interest rate will be approved or offered.</li>
        <li><strong>Jobs and income:</strong> that you will find work, win clients or earn a particular amount after learning with us.</li>
        <li><strong>Completion or ability:</strong> that you will complete the program, pass the checkpoints, or reach any level of skill. This depends on your own effort.</li>
      </ul>
      <p>What you achieve depends on many things we do not control, including you, your clients, lenders, bureaus, the law and the market. Results differ from person to person.</p>

      <h2 id="examples-are-illustrations">3. Examples are illustrations</h2>
      <p>The scores, credit reports, dashboards, case files, app screens and the score simulator shown on our site, in our app and in our lessons are <strong>illustrative examples</strong>. They do not show real people, and they are not real credit reports. The score simulator is a simple teaching model. It is not how any credit bureau or lender calculates a score, and the result it shows is not a prediction for you or anyone else.</p>
      <p>If we share a story or testimonial, it reflects one person&apos;s experience, is not typical, and does not promise you the same result.</p>

      <h2 id="education-not-advice">4. Education, not advice</h2>
      <p>Our content is general education about credit and credit reports. It is not personal advice on credit, loans, law, tax, insurance or investment. Before you make a financial or legal decision, please speak to a qualified professional who knows your situation.</p>
      <p>Credit rules, bureau practices and the law change from time to time. We work to keep our material accurate and up to date, but we cannot promise it is complete, current or free of errors.</p>

      <h2 id="third-party-names-and-links">5. Third-party names and links</h2>
      <p>Names such as TransUnion CIBIL, Experian, Equifax, CRIF High Mark and Google Play belong to their owners. We use them only to describe what we teach or where the app can be found. We are not affiliated with, sponsored by or endorsed by them.</p>
      <p>Our site and app may link to other websites or use third-party tools. We do not control them and are not responsible for their content, accuracy or privacy practices.</p>

      <h2 id="your-own-responsibility">6. Your own responsibility</h2>
      <p>When you work with clients using what you learn, you alone are responsible for how you do it. You must:</p>
      <ul>
        <li>tell clients the truth about what can and cannot be changed;</li>
        <li>never guarantee a score, approval or timeline to anyone;</li>
        <li>dispute only information that is wrong, and never create or alter documents;</li>
        <li>get written consent before you handle a client&apos;s credit report or personal data;</li>
        <li>follow all laws and the rules of bureaus and lenders that apply to you.</li>
      </ul>
      <p>You must not say or suggest that Credit Saar certifies you, vouches for your work, or guarantees any result for your clients.</p>

      <h2 id="limits-on-our-liability">7. Limits on our liability</h2>
      <p>To the fullest extent the law allows, we are not liable for any loss, damage, cost or missed opportunity that arises from using our website, app or program, or from relying on our content. This includes loss of income, profit, business or reputation, and indirect or consequential loss. Our total liability is limited as set out in our <Link href="/terms">Terms and Conditions</Link>.</p>
      <p>Nothing in this statement limits any liability that cannot be limited by law, or any right you have as a consumer under Indian law.</p>

      <h2 id="site-and-app-availability">8. Site and app availability</h2>
      <p>We try to keep our website and app running, but we do not promise they will be uninterrupted, secure or free of errors. Features, lessons and schedules may change.</p>

      <h2 id="changes-to-this-statement">9. Changes to this statement</h2>
      <p>We may update this statement when our services or the law change. The date at the top shows the latest version.</p>

      <h2 id="related-documents">10. Related documents</h2>
      <p>Please also read our <Link href="/terms">Terms and Conditions</Link>, <Link href="/refund-policy">Refund Policy</Link> and <Link href="/privacy">Privacy Policy</Link>. Together they form the full terms on which we offer our services.</p>

      <h2 id="contact-us">11. Contact us</h2>
      <p>If you have a question about this statement, write to our Grievance Officer.</p>
      <div className="card">
        <p><strong>Grievance Officer:</strong> Nitin Verma</p>
        <p><strong>Email:</strong> <a href="mailto:nitinv@creditsaar.com">nitinv@creditsaar.com</a></p>
        <p><strong>Phone:</strong> <a href="tel:+919717164500">9717164500</a></p>
        <p><strong>Company:</strong> Optimystic Auxiliary Services Private Ltd</p>
      </div>
    </div>
  );
}
