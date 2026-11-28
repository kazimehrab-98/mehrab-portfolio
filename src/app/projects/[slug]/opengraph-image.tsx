import { getProject, projects } from "@/content/projects";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "Case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  const summary = p?.summary ?? "";
  return ogCard({
    eyebrow: "System case study",
    title: p?.title ?? "Case study",
    subtitle: summary.length > 120 ? `${summary.slice(0, 120)}…` : summary,
    tags: p?.stack ?? [],
  });
}
