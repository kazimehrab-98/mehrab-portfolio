import { site } from "@/content/site";
import { ogCard, ogSize } from "@/lib/og";

export const alt = `${site.name} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({
    eyebrow: "Portfolio",
    title: `${site.name}`,
    subtitle: site.role,
    tags: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Redis"],
  });
}
