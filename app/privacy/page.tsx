import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <div className="wrap ph post legal">
      <h1><T k="pp">Privacy Policy</T></h1>
      <p className="note">Draft template. Have a lawyer review it before launch.</p>
      <h2>What we collect</h2><p>Details you enter in our forms and app, such as name, email, mobile number, city, profession and language.</p>
      <h2>How we use it</h2><p>To run training, contact you about batches, support you in the app and improve our services.</p>
      <h2>Sharing</h2><p>We do not sell personal data. We may share it with service providers who help us operate the site and app, or where the law requires.</p>
      <h2>Your choices</h2><p>You can ask us to correct or delete your data through the <Link href="/contact">contact page</Link>.</p>
    </div>
  );
}
