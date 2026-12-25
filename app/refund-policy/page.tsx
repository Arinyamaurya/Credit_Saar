import type { Metadata } from "next";
import Link from "next/link";
import Tbc from "../components/Tbc";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Credit Saar’s refund policy: what it covers, what to read before you pay, and how to report a payment problem.",
};

export default function RefundPolicy() {
  return (
    <div className="wrap ph post legal" lang="en">
      <h1>Refund Policy</h1>
      <p className="meta">Last updated: <time dateTime="2026-12-09">Dec 9, 2026</time></p>
      <p><strong>All fees paid to Credit Saar are non-refundable, in every case.</strong> This policy applies to the Credit Advisor Program and everything included with it, offered by <strong>Optimystic Auxiliary Services Private Ltd</strong> (&quot;we&quot;, &quot;us&quot;).</p>

      <h2 id="what-this-policy-covers">What this policy covers</h2>
      <p>This policy applies to every payment made to us through our website, our Android app, or any other channel, including:</p>
      <ul>
        <li>the full fee or any instalment of the Credit Advisor Program;</li>
        <li>access to recorded lessons, Case Lab practice, checkpoints and the Credit Saar app;</li>
        <li>any extra material, session or service we offer alongside the program.</li>
      </ul>
      <p>It forms part of our <Link href="/terms">Terms and Conditions</Link>. Where the two differ on refunds, this policy decides.</p>

      <h2 id="why-we-do-not-offer-refunds">Why we do not offer refunds</h2>
      <p>The program is delivered as pre-recorded video lessons and course material. As soon as we receive your fee, we activate your access to all of it. Access is given in full and immediately, and it cannot be taken back, so we cannot return a fee once it is paid.</p>
      <p>Unlike a classroom batch, where a seat is held for you and can be given to someone else, our lessons are already recorded and ready. Your payment does not reserve a limited seat. It unlocks the full course on your account straight away.</p>
      <p>Our fees are set with this in mind, and we do not offer a trial, cooling-off period or money-back guarantee. We encourage you to review the syllabus, our <Link href="/faq">Frequently Asked Questions</Link> and our <Link href="/terms">Terms and Conditions</Link> before you enrol, and to contact us with any doubts.</p>

      <h2 id="what-this-means-for-you">What this means for you</h2>
      <ul>
        <li>No refund is given if you stop attending, do not finish the program, or change your mind.</li>
        <li>No refund is given if the program does not lead to a job, income, clients or a change in anyone&apos;s credit score. We do not promise any of these.</li>
        <li>No refund is given if we end your access because you broke our <Link href="/terms">Terms and Conditions</Link>.</li>
        <li>Fees cannot be transferred to another person or carried to another program.</li>
      </ul>
      <p>No refund, part-refund, credit or fee waiver is given for any of these reasons either:</p>
      <ul>
        <li>you did not have time to study, or your personal, health, work or financial situation changed;</li>
        <li>you bought the program by mistake, or without reading the details;</li>
        <li>you find the content different from what you expected, or too easy or too hard for you;</li>
        <li>you do not own a suitable phone or computer, or have a poor internet connection;</li>
        <li>you lose your login or your device;</li>
        <li>you have not used, or have only partly used, the lessons and features;</li>
        <li>you were told by someone else, such as a friend or a third party, something we did not say.</li>
      </ul>

      <h2 id="before-you-pay">Before you pay</h2>
      <p>Please read the program details, syllabus and our <Link href="/terms">Terms and Conditions</Link> carefully, and ask us any questions first. Paying the fee means you have read and accepted this policy. We will also show a reminder that fees are non-refundable on the enrolment form.</p>

      <h2 id="payments-taxes-and-instalments">Payments, taxes and instalments</h2>
      <p>Fees are in Indian rupees. The fee, any instalment plan and any applicable taxes, such as GST, are told to you before you pay. If you pay in instalments, each instalment is non-refundable when paid, and you remain responsible for the remaining instalments you agreed to.</p>
      <p>Our website forms do not take payment. We will give you payment details through our admissions team or an approved payment channel. Please pay only through these. We are not responsible for money sent to any other person or account.</p>

      <h2 id="payment-problems-and-access-issues">Payment problems and access issues</h2>
      <p>If your payment went through but your access is not activated, or you are charged more than once for the same enrolment because of a payment error, write to us at once with your name, mobile number and payment reference. We will look into it and work to put it right. We reply within <Tbc>7</Tbc> days.</p>
      <p>If you cannot log in, or a lesson will not play, tell us and we will help you fix it. A technical issue of this kind is a matter for support, and is not a ground for a refund.</p>

      <h2 id="bank-disputes-and-chargebacks">Bank disputes and chargebacks</h2>
      <p>Please contact us before you raise a dispute or chargeback with your bank, card company or payment app. Most problems can be sorted out quickly. If you start a chargeback for a fee you agreed to pay, we may contest it with proof of your payment and access, and we may suspend your access while it is decided.</p>

      <h2 id="offers-discounts-and-price-changes">Offers, discounts and price changes</h2>
      <p>Fees paid at a discounted or offer price are also non-refundable. If we change our fees later, or offer a lower price to someone else, you are not entitled to a refund or credit of the difference.</p>

      <h2 id="your-legal-rights">Your legal rights</h2>
      <p>This policy does not limit any rights you have under Indian consumer law.</p>

      <h2 id="acceptance-of-this-policy">Acceptance of this policy</h2>
      <p>When you pay a fee, you confirm that you have read and understood this policy, and that you agree to it. We will show a clear reminder that fees are non-refundable on the enrolment form and at the time of payment.</p>

      <h2 id="changes-to-this-policy">Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows the latest version. A change applies to payments made after it is published. It does not change the terms you agreed to when you paid.</p>

      <h2 id="questions">Questions</h2>
      <p>If you have a question about this policy or your payment, write to our Grievance Officer.</p>
      <div className="card">
        <p><strong>Grievance Officer:</strong> Nitin Verma</p>
        <p><strong>Email:</strong> <a href="mailto:nitinv@creditsaar.com">nitinv@creditsaar.com</a></p>
        <p><strong>Phone:</strong> <a href="tel:+919717164500">9717164500</a></p>
        <p><strong>Company:</strong> Optimystic Auxiliary Services Private Ltd</p>
      </div>
    </div>
  );
}
