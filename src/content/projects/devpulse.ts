import type { Project } from "./types";

export const devpulse: Project = {
  slug: "devpulse",
  placeholder: true,
  title: "DevPulse — Team Analytics API",
  summary:
    "A NestJS + PostgreSQL service that ingests Git webhooks and serves engineering metrics to a Next.js dashboard, with Redis caching hot aggregates.",
  year: "2026",
  role: "Solo — design, backend, frontend, deployment",
  stack: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "Redis", "Docker", "REST"],
  links: { live: "https://example.com", repo: "https://github.com/kazimehrab-98" },
  metrics: [
    { label: "p95 dashboard query", value: "TODO ms" },
    { label: "Cache hit rate", value: "TODO %" },
    { label: "Test coverage", value: "TODO %" },
  ],
  architecture: {
    diagram: [
      "flowchart LR",
      '  client["Next.js Dashboard"] -->|HTTPS| api["NestJS API"]',
      '  gh["GitHub Webhooks"] -->|POST /webhooks| api',
      '  api -->|read-through| cache[("Redis")]',
      '  api -->|Prisma| db[("PostgreSQL")]',
      '  api -->|enqueue| queue["BullMQ Worker"]',
      "  queue --> db",
    ].join("\n"),
    nodes: {
      client: { label: "Next.js Dashboard", description: "Server Components fetch aggregates; charts hydrate on the client only where interactive." },
      gh: { label: "GitHub Webhooks", description: "Push and PR events, verified with an HMAC signature guard before processing." },
      api: { label: "NestJS API", description: "Feature modules (ingest, metrics, auth). Guards for JWT, Pipes for DTO validation." },
      cache: { label: "Redis", description: "Read-through cache for per-team aggregates, 5-minute TTL, invalidated on ingest." },
      db: { label: "PostgreSQL", description: "Normalized events table with a composite index on (team_id, created_at)." },
      queue: { label: "BullMQ Worker", description: "Moves webhook processing off the request path so GitHub gets a fast 202." },
    },
  },
  problem: {
    statement: "Teams want cycle-time and review-latency metrics without exporting data to a third-party SaaS.",
    constraints: [
      "Webhook bursts of hundreds of events per minute must not drop data",
      "Dashboard queries over 90 days of events must feel instant",
      "Self-hostable with a single docker compose file",
    ],
  },
  data: [
    {
      title: "Why PostgreSQL over MongoDB",
      points: [
        "Metrics are relational: events, pull requests, repositories and teams reference each other.",
        "Window functions and date_trunc make cycle-time aggregation a single query.",
        "A unique constraint on the delivery ID rejects duplicate webhook deliveries.",
      ],
    },
    {
      title: "Caching strategy",
      points: [
        "Read-through Redis cache keyed by team + range, 5-minute TTL.",
        "The ingest worker deletes affected keys, so data is never staler than one event.",
        "TODO: add measured before/after latency.",
      ],
    },
  ],
  challenges: [
    {
      challenge: "Duplicate webhook deliveries inflated metrics.",
      resolution: "Idempotency via a unique constraint on the GitHub delivery ID plus an upsert in the worker.",
    },
    {
      challenge: "The 90-day aggregate query took seconds on large repos.",
      resolution: "Composite index on (team_id, created_at) and a nightly materialized rollup table.",
    },
  ],
  api: [
    {
      method: "POST",
      path: "/webhooks/github",
      summary: "Receive a GitHub event; responds 202 after enqueueing.",
      request: '{ "action": "closed", "pull_request": { "id": 1, "merged": true } }',
      response: '{ "status": "queued" }',
    },
    {
      method: "GET",
      path: "/teams/:id/metrics?range=90d",
      summary: "Cycle time, review latency and throughput for a team.",
      auth: true,
      response: '{ "cycleTimeHours": 18.4, "reviewLatencyHours": 3.1, "mergedPRs": 142 }',
    },
  ],
};
