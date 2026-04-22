import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { listCollection } from "@/lib/content";

export const metadata: Metadata = {
  title: "Resources",
  description: "A centralized hub of articles, advice, and toolkits for families and educators.",
};

export default async function ResourcesPage() {
  const resources = await listCollection("resources");
  const categories = Array.from(
    new Set(resources.map((r) => r.category).filter(Boolean) as string[]),
  ).sort((a, b) => a.localeCompare(b));

  return (
    <>
      <PageHeader
        title="Community Resource Hub"
        description="Articles, advice, and toolkits aimed at supporting parents and educators navigating the autism journey."
      />

      <Container className="py-12">
        <div className="flex flex-wrap gap-2">
          {categories.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs text-slate-600 shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          {resources.map((r) => (
            <Link
              key={r.title}
              href="#"
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-base font-semibold tracking-tight">{r.title}</h2>
                {r.category ? (
                  <span className="rounded-full border border-black/10 bg-gradient-to-br from-indigo-50 to-cyan-50 px-3 py-1 text-xs text-slate-600">
                    {r.category}
                  </span>
                ) : null}
              </div>
              {r.summary ? (
                <p className="mt-2 text-sm leading-6 text-slate-600">{r.summary}</p>
              ) : null}
            </Link>
          ))}
        </section>

        <section className="mt-14 rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">Have a resource to recommend?</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Share links, toolkits, or local programs and we’ll review them for inclusion.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            Send a recommendation
          </Link>
        </section>
      </Container>
    </>
  );
}

