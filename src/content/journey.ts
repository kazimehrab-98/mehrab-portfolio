/**
 * "2026 Engineering Journey" milestones.
 * TODO: replace with your real milestones — keep them specific and verifiable.
 */
export type Milestone = { date: string; title: string; body: string };

export const journey: Milestone[] = [
  {
    date: "2026-01",
    title: "Started building full-time",
    body: "Committed to shipping daily. Core JavaScript, TypeScript and React fundamentals.",
  },
  {
    date: "2026-03",
    title: "First full-stack app",
    body: "Express + PostgreSQL REST API with auth, deployed behind a Next.js frontend.",
  },
  {
    date: "2026-05",
    title: "Moved to NestJS & Prisma",
    body: "Modular architecture, guards for auth, pipes for validation, relational modeling with Prisma.",
  },
  {
    date: "2026-07",
    title: "Caching & real-time",
    body: "Redis for caching, rate limiting and pub/sub; MongoDB aggregation pipelines for analytics.",
  },
  {
    date: "2026-09",
    title: "Public build sprint",
    body: "Moved all work to public GitHub — the last 90 days of activity are visible below.",
  },
];
