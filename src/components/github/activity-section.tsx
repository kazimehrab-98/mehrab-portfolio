import { getGithubActivity } from "@/lib/github";
import { journey } from "@/content/journey";
import { site } from "@/content/site";
import { Card, Section, Stat } from "@/components/ui/primitives";
import { formatMonth, relativeTime } from "@/lib/utils";
import { Heatmap } from "./heatmap";

const kindLabel = { pr: "PR", push: "Push", repo: "Repo" } as const;

export async function ActivitySection() {
  const data = await getGithubActivity();
  const unavailable = data.source === "unavailable";

  return (
    <Section
      id="activity"
      eyebrow="Momentum"
      title="90-day GitHub activity & the 2026 journey"
      description="Live data from GitHub, refreshed every 6 hours. The timeline gives context for the work before my public commit history."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,22rem)]">
        <div className="flex min-w-0 flex-col gap-5">
          <Card>
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-semibold">Last 90 days</h3>
              <a
                href={`https://github.com/${data.login}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent hover:underline"
              >
                @{data.login}
              </a>
            </div>
            {unavailable ? (
              <p className="rounded-lg bg-surface-2 p-4 text-sm text-muted">
                GitHub data is temporarily unavailable.{" "}
                <a className="text-accent underline" href={site.links.github}>
                  View the profile directly
                </a>
                .
              </p>
            ) : (
              <Heatmap days={data.days} />
            )}

            <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <Stat label="Contributions" value={data.totals.contributions} />
              <Stat label="Commits" value={data.totals.commits} />
              <Stat label="Active days" value={`${data.totals.activeDays}/90`} />
              <Stat label="Longest streak" value={`${data.totals.longestStreak}d`} />
            </dl>
          </Card>

          <div className="grid gap-5 md:grid-cols-2">
            <Card>
              <h3 className="font-semibold">Top languages</h3>
              {data.languages.length ? (
                <>
                  <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-surface-2" aria-hidden>
                    {data.languages.map((l) => (
                      <span key={l.name} style={{ width: `${l.percent}%`, background: l.color }} />
                    ))}
                  </div>
                  <ul className="mt-4 space-y-2 text-sm">
                    {data.languages.map((l) => (
                      <li key={l.name} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <span className="size-2.5 rounded-full" style={{ background: l.color }} aria-hidden />
                          {l.name}
                        </span>
                        <span className="tabular-nums text-muted">{l.percent.toFixed(1)}%</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-3 text-sm text-muted">No language data yet.</p>
              )}
            </Card>

            <Card>
              <h3 className="font-semibold">Recent activity</h3>
              {data.recent.length ? (
                <ul className="mt-4 space-y-3 text-sm">
                  {data.recent.map((a) => (
                    <li key={`${a.url}-${a.date}`} className="flex gap-3">
                      <span className="mt-0.5 h-fit shrink-0 rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">
                        {a.state === "merged" ? "Merged" : kindLabel[a.kind]}
                      </span>
                      <span className="min-w-0">
                        <a href={a.url} target="_blank" rel="noopener noreferrer" className="line-clamp-1 hover:text-accent">
                          {a.title}
                        </a>
                        <span className="block truncate text-xs text-muted">
                          {a.repo} · <time dateTime={a.date}>{relativeTime(a.date)}</time>
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-muted">No recent public activity.</p>
              )}
            </Card>
          </div>
          <p className="text-xs text-muted">
            Source: GitHub {data.source === "graphql" ? "GraphQL API" : data.source === "rest" ? "public events API" : "—"} · updated{" "}
            <time dateTime={data.fetchedAt}>{new Date(data.fetchedAt).toUTCString()}</time>
          </p>
        </div>

        <Card as="div" className="h-fit">
          <h3 className="font-semibold">2026 Engineering Journey</h3>
          <ol className="relative mt-5 space-y-6 border-l border-border pl-5">
            {journey.map((m) => (
              <li key={m.date} className="relative">
                <span aria-hidden className="absolute -left-[26px] top-1.5 size-2.5 rounded-full border-2 border-surface bg-accent" />
                <time dateTime={m.date} className="font-mono text-xs text-accent">
                  {formatMonth(m.date)}
                </time>
                <p className="mt-0.5 font-medium">{m.title}</p>
                <p className="mt-1 text-sm text-muted">{m.body}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </Section>
  );
}
