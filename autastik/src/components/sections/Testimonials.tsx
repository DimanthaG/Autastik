import { Container } from "@/components/Container";

export type Testimonial = {
  quote: string;
  name: string;
  titleOrRelation?: string;
};

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section aria-labelledby="testimonials-title" className="py-16">
      <Container>
        <div className="flex flex-col gap-4">
          <h2 id="testimonials-title" className="text-2xl font-semibold tracking-tight">
            Testimonials
          </h2>
          <p className="max-w-2xl text-sm text-slate-600">
            Words from parents and community members—celebrating progress and the impact of the
            right support.
          </p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {items.map((t, idx) => (
            <figure
              key={`${t.name}-${idx}`}
              className="group relative overflow-hidden rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-600 to-cyan-500 opacity-70" />
              <blockquote className="text-sm leading-6 text-slate-700">
                <span className="text-indigo-600">“</span>
                {t.quote}
                <span className="text-indigo-600">”</span>
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <div className="font-medium text-slate-900">{t.name}</div>
                {t.titleOrRelation ? (
                  <div className="text-slate-600">{t.titleOrRelation}</div>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

