import Link from "next/link";
import { site } from "@/content/site";
import { MobileMenu } from "./mobile-menu";

const nav = [
  { href: "/#projects", label: "Projects" },
  { href: "/#languages", label: "Languages" },
  { href: "/#stack", label: "Stack" },
  { href: "/#activity", label: "Activity" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur">
      <nav aria-label="Primary" className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="font-mono text-sm font-semibold transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          {site.name.split(" ")[0].toLowerCase()}
          <span className="text-accent">.dev</span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="relative rounded-md px-2 py-2 text-sm text-muted transition-colors hover:bg-accent/10 hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:px-3">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={site.links.resume}
            className="hidden rounded-md px-3 py-2 text-sm text-muted transition-colors hover:text-fg md:inline-flex"
            download
          >
            Resume
          </a>
          <Link
            href="/#contact"
            className="inline-flex h-10 items-center rounded-lg bg-accent px-3 text-sm font-medium text-accent-fg transition-shadow hover:shadow-lg hover:shadow-accent/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"
          >
            Book a call
          </Link>
          <MobileMenu items={nav} resumeHref={site.links.resume} />
        </div>
      </nav>
    </header>
  );
}
