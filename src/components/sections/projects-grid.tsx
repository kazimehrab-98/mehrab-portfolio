import Link from "next/link";
import { projects } from "@/content/projects";
import { Badge, Section } from "@/components/ui/primitives";

const liveProjects = [
  { name: "Alhamra", url: "https://alhamra.oddbirds.dev/" },
  { name: "Jalish", url: "https://jalish.platiroll.com/" },
];

export function ProjectsGrid() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Selected projects"
      description="Explore live projects and the engineering decisions behind selected case studies."
    >
      <ul className="mb-8 grid gap-5 md:grid-cols-2">
        {liveProjects.map((project) => (
          <li key={project.url} className="overflow-hidden rounded-xl border border-border bg-surface">
            <iframe
              src={project.url}
              title={`${project.name} website preview`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="aspect-video w-full border-0 bg-surface-2"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:underline">
                Visit website <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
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
