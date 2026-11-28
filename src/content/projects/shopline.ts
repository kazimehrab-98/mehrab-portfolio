import type { Project } from "./types";

export const shopline: Project = {
  slug: "shopline",
  placeholder: true,
  title: "Shopline — Headless Commerce",
  summary:
    "Next.js storefront with Server Actions talking to an Express + MongoDB catalog service, with Redis-backed carts and rate-limited checkout.",
  year: "2026",
  role: "Solo — full stack",
  stack: ["Next.js", "React", "TypeScript", "Express.js", "MongoDB", "Redis", "Tailwind CSS"],
  links: { live: "https://example.com", repo: "https://github.com/kazimehrab-98" },
  metrics: [
    { label: "Lighthouse performance", value: "TODO" },
    { label: "Catalog search p95", value: "TODO ms" },
  ],
  architecture: {
    diagram: [
      "flowchart LR",
      '  browser["Browser"] --> next["Next.js (ISR + Server Actions)"]',
      '  next -->|REST| catalog["Express Catalog API"]',
      '  next -->|cart ops| redis[("Redis")]',
      '  catalog --> mongo[("MongoDB")]',
      '  next -->|checkout| pay["Payment Provider"]',
    ].join("\n"),
    nodes: {
      browser: { label: "Browser", description: "Product pages are statically generated; the cart is the only client island." },
      next: { label: "Next.js", description: "ISR product pages, revalidated on demand when the catalog changes." },
      catalog: { label: "Express Catalog API", description: "Zod-validated routes, cursor pagination, text search." },
      redis: { label: "Redis", description: "Carts as hashes with a 7-day TTL; sliding-window rate limit on checkout." },
      mongo: { label: "MongoDB", description: "Products with per-category attributes; aggregation pipelines for facets." },
      pay: { label: "Payment Provider", description: "Hosted checkout; a webhook confirms the order server-side." },
    },
  },
  problem: {
    statement: "A storefront where every product category has different attributes and filters.",
    constraints: ["Per-category schemas change often", "Product pages must be static-fast", "Checkout must resist abuse"],
  },
  data: [
    {
      title: "Why MongoDB here",
      points: [
        "Product attributes vary per category, and documents avoid an entity-attribute-value table.",
        "A $facet aggregation builds all filter counts in one round trip.",
      ],
    },
    {
      title: "Redis for carts",
      points: [
        "Carts are ephemeral and write-heavy, a poor fit for the primary database.",
        "One hash per cart, with the TTL refreshed on every write.",
      ],
    },
  ],
  challenges: [
    {
      challenge: "Stale prices on statically generated pages.",
      resolution: "On-demand revalidateTag() from a catalog webhook, plus a server-side price re-check at checkout.",
    },
  ],
};
