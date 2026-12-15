import type { Metadata } from "next";
import Link from "next/link";
import T from "../components/T";
import { POSTS } from "../lib/data";

export const metadata: Metadata = { title: "Insights" };

export default function Blog() {
  return (
    <>
      <div className="wrap ph">
        <span className="kicker"><T k="n_ins">Insights</T></span>
        <h1>Plain-language guides to credit</h1>
        <p className="lead">Short reads for learners, clients and curious minds.</p>
      </div>
      <div className="wrap grid g3">
        {POSTS.map((p) => (
          <Link key={p.slug} className="card link" href={`/blog/${p.slug}`}>
            <span className="tag">{p.tag}</span>
            <h3 style={{ marginTop: 16 }}>{p.title}</h3>
            <p>{p.teaser}</p>
            <span className="meta">{p.read}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
