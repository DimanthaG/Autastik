import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { listCollection } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description: "Stories, milestones, and updates from the Autastiq community.",
};

export default async function BlogIndexPage() {
  const posts = await listCollection("blog");
  return (
    <>
      <PageHeader
        title="Blog"
        description="Milestones, practical guidance, and community updates—written for clarity and hope."
      />
      <Container className="py-12">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-base font-semibold tracking-tight">{p.title}</h2>
                {p.date ? (
                  <time className="text-xs text-slate-500" dateTime={p.date}>
                    {new Date(p.date).toLocaleDateString()}
                  </time>
                ) : null}
              </div>
              {p.excerpt ? (
                <p className="mt-2 text-sm leading-6 text-slate-600">{p.excerpt}</p>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2">
                {(p.tags ?? []).map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 bg-gradient-to-br from-indigo-50 to-cyan-50 px-3 py-1 text-xs text-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </>
  );
}

