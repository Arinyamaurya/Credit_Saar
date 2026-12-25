import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS } from "../../lib/data";
import T from "../../components/T";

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
      <Link className="crumbs" href="/blog">← <T>All articles</T></Link>
      <h1><T>{post.title}</T></h1>
      <p className="meta"><T>{post.tag}</T> · <T>{post.read}</T></p>
      {post.body.map((b, i) => {
        if ("h2" in b) return <h2 key={i}><T>{b.h2}</T></h2>;
        if ("ul" in b) return <ul key={i}>{b.ul.map((x) => <li key={x}><T>{x}</T></li>)}</ul>;
        if ("cta" in b) return <p key={i}><Link className="btn primary" href={b.cta.href}><T>{b.cta.label}</T></Link></p>;
        return <p key={i}><T>{b.p}</T></p>;
      })}
    </div>
  );
}
