import Link from "next/link";
import T from "./components/T";

export default function NotFound() {
  return (
    <div className="wrap ph">
      <h1><T>Page not found</T></h1>
      <p className="lead"><T>That page does not exist. Head back home and try again.</T></p>
      <Link className="btn primary" href="/"><T>Go home</T></Link>
    </div>
  );
}
