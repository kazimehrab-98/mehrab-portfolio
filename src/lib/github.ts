import "server-only";
import { site } from "@/content/site";

/** ISR window for all GitHub data: 6 hours. */
export const GITHUB_REVALIDATE_SECONDS = 21600;
const WINDOW_DAYS = 90;

export type ContributionDay = { date: string; count: number };
export type LanguageShare = { name: string; color: string; percent: number };
export type ActivityItem = {
  kind: "pr" | "push" | "repo";
  title: string;
  repo: string;
  url: string;
  date: string;
  state?: string;
};

export type RepoSummary = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  languageColor: string;
  stars: number;
  pushedAt: string;
};

export type GithubActivity = {
  source: "graphql" | "rest" | "unavailable";
  login: string;
  days: ContributionDay[];
  totals: {
    contributions: number;
    commits: number;
    pullRequests: number;
    reviews: number;
    activeDays: number;
    currentStreak: number;
    longestStreak: number;
  };
  languages: LanguageShare[];
  repos: RepoSummary[];
  recent: ActivityItem[];
  fetchedAt: string;
};

const fallbackColor = "#8b949e";

function isoDay(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Last WINDOW_DAYS calendar days (UTC), oldest first, each with count 0. */
function emptyWindow(now = new Date()): ContributionDay[] {
  const days: ContributionDay[] = [];
  for (let i = WINDOW_DAYS - 1; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - i));
    days.push({ date: isoDay(d), count: 0 });
  }
  return days;
}

function streaks(days: ContributionDay[]) {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // Current streak: count back from today; a zero today doesn't break a streak that ran through yesterday.
  let current = 0;
  let i = days.length - 1;
  if (i >= 0 && days[i].count === 0) i--;
  for (; i >= 0 && days[i].count > 0; i--) current++;
  return { longest, current };
}

function summarize(days: ContributionDay[]) {
  const { longest, current } = streaks(days);
  return {
    contributions: days.reduce((n, d) => n + d.count, 0),
    activeDays: days.filter((d) => d.count > 0).length,
    currentStreak: current,
    longestStreak: longest,
  };
}

function toLanguageShares(sizes: Map<string, { size: number; color: string }>): LanguageShare[] {
  const total = [...sizes.values()].reduce((n, v) => n + v.size, 0);
  if (!total) return [];
  return [...sizes.entries()]
    .map(([name, v]) => ({ name, color: v.color, percent: (v.size / total) * 100 }))
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 6);
}

/* ------------------------------------------------------------------ */
/* GraphQL (preferred — requires GITHUB_TOKEN)                         */
/* ------------------------------------------------------------------ */

const QUERY = /* GraphQL */ `
  query Activity($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        totalCommitContributions
        totalPullRequestContributions
        totalPullRequestReviewContributions
        contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        }
      }
      repositories(first: 30, ownerAffiliations: OWNER, isFork: false, orderBy: { field: PUSHED_AT, direction: DESC }) {
        nodes {
          nameWithOwner
          url
          pushedAt
          description
          stargazerCount
          primaryLanguage { name color }
          languages(first: 6, orderBy: { field: SIZE, direction: DESC }) {
            edges { size node { name color } }
          }
        }
      }
      pullRequests(first: 6, orderBy: { field: CREATED_AT, direction: DESC }) {
        nodes { title url state createdAt repository { nameWithOwner } }
      }
    }
  }
`;

type GraphQLResponse = {
  data?: {
    user: {
      contributionsCollection: {
        totalCommitContributions: number;
        totalPullRequestContributions: number;
        totalPullRequestReviewContributions: number;
        contributionCalendar: { weeks: { contributionDays: { date: string; contributionCount: number }[] }[] };
      };
      repositories: {
        nodes: {
          nameWithOwner: string;
          url: string;
          pushedAt: string;
          description: string | null;
          stargazerCount: number;
          primaryLanguage: { name: string; color: string | null } | null;
          languages: { edges: { size: number; node: { name: string; color: string | null } }[] };
        }[];
      };
      pullRequests: {
        nodes: { title: string; url: string; state: string; createdAt: string; repository: { nameWithOwner: string } }[];
      };
    } | null;
  };
  errors?: { message: string }[];
};

async function fetchViaGraphQL(login: string, token: string): Promise<GithubActivity> {
  const window = emptyWindow();
  const from = `${window[0].date}T00:00:00Z`;
  const to = new Date().toISOString();

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: QUERY, variables: { login, from, to } }),
    next: { revalidate: GITHUB_REVALIDATE_SECONDS, tags: ["github"] },
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const json = (await res.json()) as GraphQLResponse;
  const user = json.data?.user;
  if (!user) throw new Error(json.errors?.[0]?.message ?? "GitHub user not found");

  const counts = new Map<string, number>();
  for (const w of user.contributionsCollection.contributionCalendar.weeks)
    for (const d of w.contributionDays) counts.set(d.date, d.contributionCount);
  const days = window.map((d) => ({ date: d.date, count: counts.get(d.date) ?? 0 }));

  const sizes = new Map<string, { size: number; color: string }>();
  for (const repo of user.repositories.nodes)
    for (const e of repo.languages.edges) {
      const prev = sizes.get(e.node.name);
      sizes.set(e.node.name, { size: (prev?.size ?? 0) + e.size, color: e.node.color ?? fallbackColor });
    }

  const recent: ActivityItem[] = [
    ...user.pullRequests.nodes.map((pr) => ({
      kind: "pr" as const,
      title: pr.title,
      repo: pr.repository.nameWithOwner,
      url: pr.url,
      date: pr.createdAt,
      state: pr.state.toLowerCase(),
    })),
    ...user.repositories.nodes.slice(0, 6).map((r) => ({
      kind: "repo" as const,
      title: r.description ?? "Pushed new commits",
      repo: r.nameWithOwner,
      url: r.url,
      date: r.pushedAt,
    })),
  ]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 8);

  const c = user.contributionsCollection;
  return {
    source: "graphql",
    login,
    days,
    totals: {
      ...summarize(days),
      commits: c.totalCommitContributions,
      pullRequests: c.totalPullRequestContributions,
      reviews: c.totalPullRequestReviewContributions,
    },
    languages: toLanguageShares(sizes),
    repos: user.repositories.nodes.map((r) => ({
      name: r.nameWithOwner.split("/")[1] ?? r.nameWithOwner,
      url: r.url,
      description: r.description,
      language: r.primaryLanguage?.name ?? null,
      languageColor: r.primaryLanguage?.color ?? fallbackColor,
      stars: r.stargazerCount,
      pushedAt: r.pushedAt,
    })),
    recent,
    fetchedAt: new Date().toISOString(),
  };
}

/* ------------------------------------------------------------------ */
/* REST fallback (no token — public events, max ~90 days / 300 items)  */
/* ------------------------------------------------------------------ */

type RestEvent = {
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    size?: number;
    commits?: unknown[];
    action?: string;
    pull_request?: { title: string; html_url: string; state: string; merged?: boolean };
  };
};
type RestRepo = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  size: number;
  fork: boolean;
  stargazers_count: number;
  pushed_at: string;
};

// A small subset of GitHub's linguist colors for the REST fallback (GraphQL returns real colors).
const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Python: "#3572A5",
  Go: "#00ADD8",
  Shell: "#89e051",
  Dockerfile: "#384d54",
};

async function fetchViaRest(login: string): Promise<GithubActivity> {
  const opts = { next: { revalidate: GITHUB_REVALIDATE_SECONDS, tags: ["github"] } };
  const headers = { Accept: "application/vnd.github+json" };

  const pages = await Promise.all(
    [1, 2, 3].map((page) =>
      fetch(`https://api.github.com/users/${login}/events/public?per_page=100&page=${page}`, { headers, ...opts })
        .then((r) => (r.ok ? (r.json() as Promise<RestEvent[]>) : []))
        .catch(() => [] as RestEvent[]),
    ),
  );
  const events = pages.flat();
  const repos = await fetch(`https://api.github.com/users/${login}/repos?per_page=100&sort=pushed`, { headers, ...opts })
    .then((r) => (r.ok ? (r.json() as Promise<RestRepo[]>) : []))
    .catch(() => [] as RestRepo[]);

  if (!events.length && !repos.length)
    throw new Error("GitHub REST returned no data (likely rate-limited; set GITHUB_TOKEN in .env.local)");

  const window = emptyWindow();
  const idx = new Map(window.map((d, i) => [d.date, i]));
  let commits = 0;
  let pullRequests = 0;
  let reviews = 0;
  const recent: ActivityItem[] = [];

  for (const e of events) {
    const i = idx.get(e.created_at.slice(0, 10));
    if (i === undefined) continue;
    if (e.type === "PushEvent") {
      // GitHub no longer guarantees commit counts on PushEvent; treat a push as >= 1 commit.
      const n = e.payload.size ?? e.payload.commits?.length ?? 1;
      commits += n;
      window[i].count += n;
      if (recent.length < 8)
        recent.push({ kind: "push", title: `Pushed ${n} commit${n === 1 ? "" : "s"}`, repo: e.repo.name, url: `https://github.com/${e.repo.name}`, date: e.created_at });
    } else if (e.type === "PullRequestEvent" && e.payload.action === "opened" && e.payload.pull_request) {
      pullRequests++;
      window[i].count++;
      const pr = e.payload.pull_request;
      if (recent.length < 8)
        recent.push({ kind: "pr", title: pr.title, repo: e.repo.name, url: pr.html_url, date: e.created_at, state: pr.merged ? "merged" : pr.state });
    } else if (e.type === "PullRequestReviewEvent") {
      reviews++;
      window[i].count++;
    } else if (e.type === "IssuesEvent" || e.type === "CreateEvent") {
      window[i].count++;
    }
  }

  const sizes = new Map<string, { size: number; color: string }>();
  for (const r of repos) {
    if (r.fork || !r.language) continue;
    const prev = sizes.get(r.language);
    sizes.set(r.language, { size: (prev?.size ?? 0) + Math.max(r.size, 1), color: LANG_COLORS[r.language] ?? fallbackColor });
  }

  return {
    source: "rest",
    login,
    days: window,
    totals: { ...summarize(window), commits, pullRequests, reviews },
    languages: toLanguageShares(sizes),
    repos: repos
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name,
        url: r.html_url,
        description: r.description,
        language: r.language,
        languageColor: (r.language && LANG_COLORS[r.language]) || fallbackColor,
        stars: r.stargazers_count,
        pushedAt: r.pushed_at,
      })),
    recent,
    fetchedAt: new Date().toISOString(),
  };
}

/** Never throws: returns an "unavailable" payload so the page always renders. */
export async function getGithubActivity(login: string = site.githubUsername): Promise<GithubActivity> {
  const token = process.env.GITHUB_TOKEN;
  try {
    if (token) return await fetchViaGraphQL(login, token);
  } catch (err) {
    console.warn("[github] GraphQL failed, falling back to REST:", err instanceof Error ? err.message : err);
  }
  try {
    return await fetchViaRest(login);
  } catch (err) {
    // warn (not error): the page renders an "unavailable" state, so this shouldn't trip the dev error overlay
    console.warn("[github] REST fallback failed:", err instanceof Error ? err.message : err);
  }
  const days = emptyWindow();
  return {
    source: "unavailable",
    login,
    days,
    totals: { ...summarize(days), commits: 0, pullRequests: 0, reviews: 0 },
    languages: [],
    repos: [],
    recent: [],
    fetchedAt: new Date().toISOString(),
  };
}
