import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import T from "../../components/T";
import { POSTS } from "../../lib/data";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return { title: post ? post.title : "Insights", description: post?.teaser };
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="wrap ph post">
      <Link className="crumbs" href="/blog">← All articles</Link>
      <h1>{post.title}</h1>
      <p className="meta">{post.tag} · {post.read}</p>
      {post.body.map((b, i) => {
        if ("h2" in b) return <h2 key={i}>{b.h2}</h2>;
        if ("ul" in b) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
        if ("cta" in b) {
          const label = b.cta.href === "/enroll" ? <T k="j1">{b.cta.label}</T> : b.cta.label;
          return <p key={i}><Link className="btn primary" href={b.cta.href}>{label}</Link></p>;
        }
        return <p key={i}>{b.p}</p>;
      })}
    </div>
  );
}
