import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "../lib/data";
import T from "../components/T";

export const metadata: Metadata = { title: "Guides to Credit", description: "Short, plain-language guides to credit scores and credit reports from CreditSaar." };

export default function Blog() {
  return (
    <>
      <div className="wrap ph">
        <h1><T>Plain-language guides to credit</T></h1>
        <p className="lead"><T>Short reads on scores, reports and getting honest help.</T></p>
      </div>
      <div className="wrap grid g3">
        {POSTS.map((p) => (
          <Link key={p.slug} className="card link" href={`/blog/${p.slug}`}>
            <span className="tag"><T>{p.tag}</T></span>
            <h3 style={{ marginTop: 16 }}><T>{p.title}</T></h3>
            <p><T>{p.teaser}</T></p>
            <span className="meta"><T>{p.read}</T></span>
          </Link>
        ))}
      </div>
    </>
  );
}
