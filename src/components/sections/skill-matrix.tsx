import Link from "next/link";
import { skillMatrix } from "@/content/skills";
import { projectsUsing } from "@/content/projects";
import { Card, Section } from "@/components/ui/primitives";

export function SkillMatrix() {
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title="Technical stack, linked to where I used it"
      description="Every technology below links to the case studies where it was applied."
    >
      <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
        {skillMatrix.map((cat) => (
          <Card key={cat.title}>
            <h3 className="font-semibold">{cat.title}</h3>
            <p className="mt-1 font-text text-sm text-muted">{cat.description}</p>
            {/* Tablet: two columns of skills per card so full-width cards don't waste space. */}
            <ul className="mt-4 grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
              {cat.skills.map((skill) => {
                const used = projectsUsing(skill.name);
                return (
                  <li key={skill.name} className="border-t border-border py-3">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-medium">{skill.name}</span>
                      {skill.detail && <span className="text-right text-xs text-muted">{skill.detail}</span>}
                    </div>
                    {used.length > 0 && (
                      <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-xs">
                        <span className="text-muted">Used in:</span>
                        {used.map((p) => (
                          <Link key={p.slug} href={`/projects/${p.slug}`} className="text-accent underline-offset-2 hover:underline">
                            {p.title.split(" — ")[0]}
                          </Link>
                        ))}
                      </p>
                    )}
                  </li>
                );
              })}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
