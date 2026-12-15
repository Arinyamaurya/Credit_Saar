import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms and Conditions" };

export default function Terms() {
  return (
    <div className="wrap ph post legal">
      <h1>Terms and Conditions</h1>
      <p className="note">Draft template. Have a lawyer review it before launch.</p>
      <h2>Using our services</h2><p>Course access is for the registered learner only. Do not share logins, recordings or materials.</p>
      <h2>Fees and refunds</h2><p>Fees and any refund rules are stated at enrolment. Add your final policy here.</p>
      <h2>Ethical practice</h2><p>Learners agree to dispute only inaccurate information and not to guarantee outcomes to customers.</p>
    </div>
  );
}
