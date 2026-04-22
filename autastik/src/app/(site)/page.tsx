import Link from "next/link";
import { Container } from "@/components/Container";
import { Testimonials } from "@/components/sections/Testimonials";
import { ImageCarousel } from "@/components/carousel/ImageCarousel";
import { galleryImages } from "@/lib/gallery";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div className="flex flex-col gap-6">
              <p className="inline-flex w-fit items-center rounded-full border border-black/10 bg-white/80 px-3 py-1 text-xs text-slate-600 shadow-sm">
                Autism awareness • Parent resources • Program spotlights
              </p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Support, resources, and real stories for parents—built with care.
              </h1>
              <p className="max-w-xl text-base leading-7 text-slate-600">
                Autastiq highlights programs that help kids thrive and curates practical guidance
                for parents—so support is easier to find, understand, and act on.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/resources"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
                >
                  Browse resources
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white/90 px-5 text-sm font-medium text-slate-900 shadow-sm hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
                >
                  Get in touch
                </Link>
              </div>

              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-sm">
                  <div className="text-xs font-medium text-slate-600">Curated resources</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    Checklists & toolkits
                  </div>
                </div>
                <div className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-sm">
                  <div className="text-xs font-medium text-slate-600">Program spotlights</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    Therapy & community
                  </div>
                </div>
                <div className="rounded-2xl border border-black/5 bg-white/80 p-4 shadow-sm">
                  <div className="text-xs font-medium text-slate-600">Stories</div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">
                    Milestones & wins
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              <ImageCarousel
                items={galleryImages.slice(0, 5)}
                autoPlayMs={6500}
                className="shadow-md"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                  <h2 className="text-sm font-semibold tracking-tight text-slate-900">
                    Inspired by Malachi
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    A journey that shows what’s possible with the right programs and support.
                  </p>
                  <Link
                    href="/about"
                    className="mt-4 inline-flex text-sm font-medium text-indigo-700 hover:underline"
                  >
                    Read our story
                  </Link>
                </div>
                <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                  <h2 className="text-sm font-semibold tracking-tight text-slate-900">
                    Share a moment
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Have a photo, program, or resource that helped your family?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex text-sm font-medium text-indigo-700 hover:underline"
                  >
                    Send it to Autastiq
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="grid gap-6 md:grid-cols-3">
            <Link
              href="/programs"
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">Programs</h2>
              <p className="mt-2 text-sm text-slate-600">
                Discover therapies and instructors that support growth.
              </p>
            </Link>
            <Link
              href="/resources"
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">Resource hub</h2>
              <p className="mt-2 text-sm text-slate-600">
                Practical articles, checklists, and toolkits for parents.
              </p>
            </Link>
            <Link
              href="/blog"
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Stories & updates
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Milestones, wins, and helpful updates for families.
              </p>
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm md:p-10">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">Moments & milestones</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  Browse our gallery of supportive programs, family wins, and community connections.
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
              >
                View gallery
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <Testimonials
        items={[
          {
            quote:
              "Autastiq helped us feel less alone—clear guidance, calm design, and real stories that matter.",
            name: "Parent community member",
            titleOrRelation: "Caregiver",
          },
          {
            quote:
              "The program spotlights make it easy to understand what support is available and how to get started.",
            name: "Local educator",
            titleOrRelation: "Teacher",
          },
          {
            quote:
              "Celebrating small wins is powerful. This site keeps the focus on strengths and growth.",
            name: "Community supporter",
            titleOrRelation: "Volunteer",
          },
        ]}
      />

      <section className="py-16">
        <Container>
          <div className="rounded-3xl border border-black/5 bg-white p-8 shadow-sm md:p-10">
            <h2 className="text-2xl font-semibold tracking-tight">
              Need support or have a resource to share?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Reach out with questions, program recommendations, or stories worth celebrating.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-5 text-sm font-medium text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
              >
                Contact Autastiq
              </Link>
              <Link
                href="/resources"
                className="inline-flex h-11 items-center justify-center rounded-full border border-black/10 bg-white px-5 text-sm font-medium text-slate-900 shadow-sm hover:bg-white focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
              >
                Explore the hub
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

