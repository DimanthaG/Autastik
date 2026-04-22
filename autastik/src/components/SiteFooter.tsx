import Link from "next/link";
import { Container } from "@/components/Container";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-white/60 py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-semibold tracking-tight">
            <span className="bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
              Autastiq
            </span>
          </p>
          <p className="text-sm text-slate-600">
            Empowering families. Celebrating milestones. Sharing essential resources.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link className="text-slate-600 hover:text-slate-900" href="/about">
            About
          </Link>
          <Link className="text-slate-600 hover:text-slate-900" href="/programs">
            Programs
          </Link>
          <Link className="text-slate-600 hover:text-slate-900" href="/resources">
            Resources
          </Link>
          <Link className="text-slate-600 hover:text-slate-900" href="/gallery">
            Gallery
          </Link>
          <Link className="text-slate-600 hover:text-slate-900" href="/contact">
            Contact
          </Link>
        </div>
      </Container>
    </footer>
  );
}

