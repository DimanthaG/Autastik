import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { listCollection } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
  description: "Program and instructor spotlights that support neurodivergent children.",
};

const instructors = [
  {
    name: "Program instructor",
    bio: "A dedicated guide who creates a safe, motivating space for children to learn at their pace.",
    specialties: ["Patient coaching", "Strengths-based instruction"],
  },
  {
    name: "Therapy lead",
    bio: "Supports families with practical strategies and collaboration across home and school.",
    specialties: ["Sensory supports", "Routine building"],
  },
  {
    name: "Community mentor",
    bio: "Helps children celebrate progress through encouragement, structure, and gentle challenge.",
    specialties: ["Confidence building", "Communication"],
  },
];

export default async function ProgramsPage() {
  const programs = await listCollection("programs");
  return (
    <>
      <PageHeader
        title="Programs & Instructor Spotlights"
        description="Highlighting life-changing support—like equine therapy—and the people who make growth feel possible."
      />

      <Container className="py-12">
        <section>
          <h2 className="text-xl font-semibold tracking-tight">Programs</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {programs.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <h3 className="text-base font-semibold tracking-tight">{p.title}</h3>
                {p.summary ? (
                  <p className="mt-2 text-sm leading-6 text-slate-600">{p.summary}</p>
                ) : null}
                {p.highlights?.length ? (
                  <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span
                          aria-hidden
                          className="mt-[3px] h-2 w-2 rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-semibold tracking-tight">Instructor spotlights</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {instructors.map((i) => (
              <div
                key={i.name}
                className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <h3 className="text-base font-semibold tracking-tight">{i.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{i.bio}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {i.specialties.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-black/10 bg-gradient-to-br from-indigo-50 to-cyan-50 px-3 py-1 text-xs text-slate-600"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Container>
    </>
  );
}

