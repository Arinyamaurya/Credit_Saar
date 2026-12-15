import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap ph">
      <span className="kicker">404</span>
      <h1>Page not found</h1>
      <p className="lead">That page does not exist. Head back home and try again.</p>
      <Link className="btn primary" href="/">Go home</Link>
    </div>
  );
}
