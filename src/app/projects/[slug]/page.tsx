import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import type { Endpoint } from "@/content/projects/types";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { LinkButton } from "@/components/ui/button";
import { Badge, Card, Stat } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { type: "article", title: project.title, description: project.summary, url: `/projects/${project.slug}` },
  };
}

const methodColor: Record<Endpoint["method"], string> = {
  GET: "bg-sky-500/15 text-sky-700",
  POST: "bg-emerald-500/15 text-emerald-700",
  PUT: "bg-amber-500/15 text-amber-700",
  PATCH: "bg-violet-500/15 text-violet-700",
  DELETE: "bg-red-500/15 text-red-700",
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm text-muted">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  const tabs = [
    {
      id: "architecture",
      label: "Architecture",
      content: (
        <div>
          <p className="mb-5 max-w-2xl text-sm text-muted">
            Click a component in the diagram or the list to inspect its responsibility and how requests flow through it.
          </p>
          <ArchitectureDiagram diagram={project.architecture.diagram} nodes={project.architecture.nodes} />
        </div>
      ),
    },
    {
      id: "tradeoffs",
      label: "Engineering Trade-offs",
      shortLabel: "Trade-offs",
      content: (
        <div className="space-y-5">
          <Card>
            <h3 className="font-semibold">Problem statement & constraints</h3>
            <p className="mt-2 text-sm">{project.problem.statement}</p>
            <div className="mt-4">
              <Bullets items={project.problem.constraints} />
            </div>
          </Card>
          <div className="grid gap-5 md:grid-cols-2">
            {project.data.map((section) => (
              <Card key={section.title}>
                <h3 className="mb-3 font-semibold">{section.title}</h3>
                <Bullets items={section.points} />
              </Card>
            ))}
          </div>
          <Card>
            <h3 className="font-semibold">Key challenges & resolutions</h3>
            <dl className="mt-4 space-y-5">
              {project.challenges.map((c) => (
                <div key={c.challenge} className="grid gap-1 md:grid-cols-2 md:gap-6">
                  <dt className="text-sm font-medium">
                    <span className="mr-2 font-mono text-xs text-red-600">Problem</span>
                    {c.challenge}
                  </dt>
                  <dd className="text-sm text-muted">
                    <span className="mr-2 font-mono text-xs text-emerald-700">Fix</span>
                    {c.resolution}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      ),
    },
    ...(project.api?.length
      ? [
          {
            id: "api",
            label: "API Preview",
            shortLabel: "API",
            content: (
              <ul className="space-y-4">
                {project.api.map((e) => (
                  <li key={`${e.method} ${e.path}`}>
                    <Card>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={cn("rounded px-2 py-0.5 font-mono text-xs font-semibold", methodColor[e.method])}>{e.method}</span>
                        <code className="font-mono text-sm">{e.path}</code>
                        {e.auth && <Badge>auth required</Badge>}
                      </div>
                      <p className="mt-2 text-sm text-muted">{e.summary}</p>
                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {e.request && (
                          <div>
                            <p className="mb-1 text-xs text-muted">Request body</p>
                            <pre className="overflow-x-auto rounded-lg bg-surface-2 p-3 font-mono text-xs">{e.request}</pre>
                          </div>
                        )}
                        {e.response && (
                          <div>
                            <p className="mb-1 text-xs text-muted">Response</p>
                            <pre className="overflow-x-auto rounded-lg bg-surface-2 p-3 font-mono text-xs">{e.response}</pre>
                          </div>
                        )}
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
  ];

  return (
    <article className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12 lg:py-16">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
        <Link href="/#projects" className="hover:text-fg">
          <ArrowLeft size={16} className="inline-block" aria-hidden="true" /> All case studies
        </Link>
      </nav>

      {project.placeholder && (
        <p role="note" className="mb-8 rounded-lg border border-amber-500/40 bg-amber-500/10 p-4 text-sm text-amber-800">
          <strong>Placeholder case study.</strong> Replace this content in{" "}
          <code className="font-mono">src/content/projects/{project.slug}.ts</code> with a real project, then remove{" "}
          <code className="font-mono">placeholder: true</code>.
        </p>
      )}

      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          Case study · {project.year}
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">{project.title}</h1>
        <p className="font-text mt-4 text-base text-muted sm:text-lg">{project.summary}</p>
        <p className="mt-3 text-sm text-muted">
          <span className="font-medium text-fg">Role:</span> {project.role}
        </p>
        <ul aria-label="Tech stack" className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li key={s}>
              <Badge>{s}</Badge>
            </li>
          ))}
        </ul>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap [&>*:only-child]:col-span-2">
          {project.links.live && (
            <LinkButton href={project.links.live} external>
              Live demo <ArrowUpRight size={16} className="inline-block" aria-hidden="true" />
            </LinkButton>
          )}
          {project.links.repo && (
            <LinkButton href={project.links.repo} external variant="secondary">
              Source on GitHub
            </LinkButton>
          )}
        </div>
      </header>

      {project.metrics && (
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 lg:grid-cols-4 max-sm:[&>div:last-child:nth-child(odd)]:col-span-2">
          {project.metrics.map((m) => (
            <Stat key={m.label} label={m.label} value={m.value} />
          ))}
        </dl>
      )}

      <div className="mt-12">
        <Tabs items={tabs} label={`${project.title} details`} />
      </div>

      <footer className="mt-12 flex flex-col gap-4 border-t border-border pt-8 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
        <LinkButton href="/#contact" className="w-full sm:w-auto">
          Discuss this project in an interview
        </LinkButton>
        {next.slug !== project.slug && (
          <Link href={`/projects/${next.slug}`} className="text-sm text-muted hover:text-fg">
            Next: <span className="font-medium text-fg">{next.title}</span> <ArrowRight size={16} className="inline-block" aria-hidden="true" />
          </Link>
        )}
      </footer>
    </article>
  );
}
