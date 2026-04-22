import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import { getFromCollection, listCollection } from "@/lib/content";

export async function generateStaticParams() {
  const posts = await listCollection("blog");
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> | Metadata {
  return (async () => {
    const { slug } = await params;
    const post = await getFromCollection("blog", slug);
    if (!post) return { title: "Post not found" };
    return {
      title: post.title,
      description: post.excerpt ?? post.summary,
    };
  })();
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getFromCollection("blog", slug);
  if (!post) notFound();

  return (
    <article className="py-12">
      <Container>
        <Link href="/blog" className="text-sm text-slate-600 hover:underline">
          ← Back to blog
        </Link>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {post.date ? (
            <time className="text-xs text-slate-500" dateTime={post.date}>
              {new Date(post.date).toLocaleDateString()}
            </time>
          ) : null}
          {(post.tags ?? []).map((t) => (
            <span
              key={t}
              className="rounded-full border border-black/10 bg-gradient-to-br from-indigo-50 to-cyan-50 px-3 py-1 text-xs text-slate-600"
            >
              {t}
            </span>
          ))}
        </div>
        <div
          className="mt-8 space-y-4 text-sm leading-7 text-slate-700 [&_a]:text-indigo-700 [&_a]:underline"
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </Container>
    </article>
  );
}

