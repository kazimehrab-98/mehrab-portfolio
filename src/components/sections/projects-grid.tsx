import Link from "next/link";
import { projects } from "@/content/projects";
import { Badge, Section } from "@/components/ui/primitives";

export function ProjectsGrid() {
  return (
    <Section
      id="projects"
      eyebrow="Case studies"
      title="Systems I've designed and shipped"
      description="Each case study covers the architecture, the data model and the trade-offs behind it — not just screenshots."
    >
      {/* On 2-column tablets, an odd last card spans the full row instead of leaving a gap. */}
      <ul className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 md:max-lg:[&>li:last-child:nth-child(odd)]:col-span-2">
        {projects.map((p) => (
          <li key={p.slug} className="group relative flex flex-col rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted">
              <span>{p.year}</span>
              {p.placeholder && <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-700 dark:text-amber-400">placeholder</span>}
            </div>
            <h3 className="text-lg font-semibold">
              <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {p.title}
              </Link>
            </h3>
            <p className="mt-2 flex-1 text-sm text-muted">{p.summary}</p>
            <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.slice(0, 6).map((s) => (
                <li key={s}>
                  <Badge>{s}</Badge>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-medium text-accent">
              Read case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
