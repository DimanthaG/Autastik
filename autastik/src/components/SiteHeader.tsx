import Link from "next/link";
import { Container } from "@/components/Container";

const navItems = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/resources", label: "Resources" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight">
          <span className="rounded-lg bg-gradient-to-r from-indigo-600 to-cyan-500 bg-clip-text text-transparent">
            Autastiq
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/resources"
          className="inline-flex h-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 text-sm font-medium text-white shadow-sm hover:opacity-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
        >
          Explore resources
        </Link>
      </Container>
    </header>
  );
}

