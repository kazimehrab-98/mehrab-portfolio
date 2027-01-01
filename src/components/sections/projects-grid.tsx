import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { projects } from "@/content/projects";
import { Badge, Section } from "@/components/ui/primitives";

const liveProjects = [
  { name: "Roam Bengal", url: "https://roambengal.com/", embed: false },
  { name: "Alhamra", url: "https://alhamra.oddbirds.dev/", embed: false },
  { name: "Jalish", url: "https://jalish.platiroll.com/", embed: true },
  { name: "Platiroll", url: "https://platiroll.com/bn", embed: true },
  { name: "Oddbirds", url: "https://oddbirds.dev/", embed: true },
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
          <li key={project.url} className="overflow-hidden rounded-xl border border-border bg-surface transition-[border-color,box-shadow] duration-300 hover:border-accent focus-within:border-accent hover:shadow-lg motion-safe:transition-all motion-safe:hover:-translate-y-1">
            {project.embed ? (
              <iframe
                src={project.url}
                title={`${project.name} website preview`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="aspect-video w-full border-0 bg-surface-2"
              />
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${project.name} website (opens in a new tab)`}
                className="group flex aspect-video w-full flex-col justify-between bg-gradient-to-br from-[#321a1d] via-[#562b2d] to-[#1c161a] p-7 text-[#f8eee3] sm:p-10"
              >
                <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#ead1bb]">Selected project</span>
                <span className="font-serif text-4xl tracking-tight sm:text-5xl">{project.name}</span>
                <span className="text-sm text-[#ead1bb] group-hover:underline">Explore the website <ArrowUpRight size={16} className="inline-block" aria-hidden="true" /></span>
              </a>
            )}
            <div className="flex items-center justify-between gap-4 p-5">
              <h3 className="text-lg font-semibold">{project.name}</h3>
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:underline">
                Visit website <ArrowUpRight size={16} className="inline-block" aria-hidden="true" />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
      {/* On 2-column tablets, an odd last card spans the full row instead of leaving a gap. */}
      <ul className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3 md:max-lg:[&>li:last-child:nth-child(odd)]:col-span-2">
        {projects.map((p) => (
          <li key={p.slug} className="group relative flex flex-col rounded-xl border border-border bg-surface p-5 transition-[border-color,box-shadow] duration-300 hover:border-accent focus-within:border-accent hover:shadow-lg motion-safe:transition-all motion-safe:hover:-translate-y-1 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs text-muted">
              <span>{p.year}</span>
              {p.placeholder && <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-amber-700">placeholder</span>}
            </div>
            <h3 className="text-lg font-semibold">
              <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                {p.title}
              </Link>
            </h3>
            <p className="mt-2 flex-1 font-text text-sm text-muted">{p.summary}</p>
            <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.slice(0, 6).map((s) => (
                <li key={s}>
                  <Badge>{s}</Badge>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-medium text-accent">
              Read case study <ArrowRight size={16} aria-hidden="true" className="inline-block motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
