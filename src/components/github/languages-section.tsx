import { getGithubActivity } from "@/lib/github";
import { site } from "@/content/site";
import { Card, Section } from "@/components/ui/primitives";

export async function LanguagesSection() {
  const data = await getGithubActivity();

  return (
    <Section
      id="languages"
      eyebrow="GitHub profile"
      title="Languages I work with"
      description="A breakdown of the languages used across my public, non-fork GitHub repositories."
    >
      <Card>
        {data.languages.length ? (
          <>
            <div
              className="flex h-3 overflow-hidden rounded-full bg-surface-2"
              role="img"
              aria-label={`Language breakdown: ${data.languages.map((language) => `${language.name} ${language.percent.toFixed(1)}%`).join(", ")}`}
            >
              {data.languages.map((language) => (
                <span
                  key={language.name}
                  style={{ width: `${language.percent}%`, backgroundColor: language.color }}
                />
              ))}
            </div>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {data.languages.map((language) => (
                <li key={language.name} className="flex items-center justify-between gap-3 border-t border-border pt-3">
                  <span className="flex items-center gap-2 font-medium">
                    <span className="size-3 rounded-full" style={{ backgroundColor: language.color }} aria-hidden="true" />
                    {language.name}
                  </span>
                  <span className="font-mono text-sm tabular-nums text-muted">{language.percent.toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-muted">
            GitHub language data is temporarily unavailable. {" "}
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="text-accent underline">
              View my GitHub profile
            </a>
            .
          </p>
        )}
        <p className="mt-5 text-xs text-muted">
          Based on GitHub&apos;s detected code size · {" "}
          <a href={`https://github.com/${data.login}`} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
            @{data.login}
          </a>
        </p>
      </Card>
    </Section>
  );
}
