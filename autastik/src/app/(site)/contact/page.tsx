import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out to Autastiq with questions, resources, or stories to share.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="Have a question, a resource to recommend, or a story to celebrate? Send a message and we’ll get back to you."
      />
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-2">
          <section className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold tracking-tight">Send a message</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Share a question, a resource link, or a milestone story. We’ll respond as soon as we
              can.
            </p>
            <ContactForm />
          </section>

          <aside className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="text-base font-semibold tracking-tight">What to include</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li>
                <span className="font-medium">Resource links:</span> toolkits, articles, or local
                services that helped your family or students.
              </li>
              <li>
                <span className="font-medium">Program spotlights:</span> therapies and instructors
                worth celebrating.
              </li>
              <li>
                <span className="font-medium">Stories:</span> milestones—big or small—that deserve
                recognition.
              </li>
            </ul>
          </aside>
        </div>
      </Container>
    </>
  );
}

