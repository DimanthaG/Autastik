import { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "About",
  description: "The story and mission behind Autastiq, inspired by Malachi.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Autastiq"
        description="Autastiq is a mission-driven platform built to share milestone stories, connect families, and make practical support easier to find."
      />
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <section className="md:col-span-2">
            <h2 className="text-xl font-semibold tracking-tight">Inspired by Malachi</h2>
            <p className="mt-3 text-sm leading-6 text-foreground/80">
              Malachi’s journey—from mastering horseback riding in equine therapy to thriving
              alongside dedicated instructors—shows what’s possible when the right support meets a
              child’s unique strengths.
            </p>
            <p className="mt-4 text-sm leading-6 text-foreground/80">
              Autastiq exists to help families and educators discover programs, tools, and guidance
              that respect neurodivergent experiences. We design for calm clarity, accessibility,
              and dignity—so information is easier to absorb and act on.
            </p>
          </section>

          <aside className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold tracking-tight">Our values</h2>
            <ul className="mt-4 space-y-3 text-sm text-foreground/80">
              <li>
                <span className="font-medium">Accessibility first:</span> sensory-friendly design
                with readable typography and thoughtful layout.
              </li>
              <li>
                <span className="font-medium">Strengths-based:</span> celebrate progress and
                capability at every pace.
              </li>
              <li>
                <span className="font-medium">Practical support:</span> resources that help next
                steps feel possible.
              </li>
            </ul>
          </aside>
        </div>

        <section className="mt-14 rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold tracking-tight">What we’re building</h2>
          <p className="mt-3 text-sm leading-6 text-foreground/70">
            Program and instructor spotlights, a community resource hub, and stories that remind
            families they’re not alone.
          </p>
        </section>
      </Container>
    </>
  );
}

