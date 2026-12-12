import { site } from "@/content/site";
import { LinkButton } from "@/components/ui/button";
import { monthsSince } from "@/lib/utils";

const coreStack = ["TypeScript", "React / Next.js", "Node.js / NestJS", "PostgreSQL / Redis", "MySQL / MongoDB"];

export function Hero() {
  const months = monthsSince(site.buildingSince);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-96 bg-[radial-gradient(ellipse_at_center,var(--accent-soft),transparent_65%)] opacity-60"
      />
      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 md:pb-20 md:pt-20 lg:pb-24 lg:pt-28">
        <p className="mb-6 inline-flex items-center gap-2 rounded-2xl border border-border bg-surface px-3 py-1.5 text-xs text-muted sm:rounded-full">
          <span className="relative flex size-2 shrink-0">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          <span>Shipping full-stack since Jan 2026 · {months} months of continuous building</span>
        </p>

        <h1 id="hero-title" className="max-w-4xl text-[2.5rem] leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          {site.name}
          <span className="block text-muted">{site.role}</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base text-muted sm:text-lg">{site.tagline}</p>

        <ul aria-label="Core stack" className="mt-6 flex flex-wrap gap-2">
          {coreStack.map((s) => (
            <li key={s} className="rounded-md border border-border bg-surface px-3 py-1 font-mono text-xs">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">
          <LinkButton href="#projects" className="px-5 py-3">
            Explore System Case Studies →
          </LinkButton>
          <LinkButton href="#contact" variant="secondary" className="px-5 py-3">
            Schedule an Interview
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
