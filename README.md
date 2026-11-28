# Mehrab Hossain — Full-Stack Software Engineer Portfolio

A Next.js (App Router) + TypeScript + Tailwind CSS portfolio. It doubles as a working example of production-style engineering: ISR-cached GitHub data, a rate-limited contact API with validation, interactive architecture diagrams and dynamic OpenGraph cards.

## Features

- **Hero** that states the target role and core stack, with "Explore System Case Studies" and "Schedule an Interview" buttons and a badge showing how long I've been building since Jan 2026.
- **Case studies** at `/projects/[slug]`: live and source links, an interactive Mermaid architecture diagram (click a component to inspect it), an Engineering Trade-offs tab and an optional API preview tab.
- **Skill matrix** grouped into Frontend, Backend, and Data & Infrastructure. Each skill links to the projects that use it, worked out from each project's `stack`.
- **90-day GitHub activity**: a heatmap you can use with the keyboard, plus commit and streak stats, top languages, recent PRs and pushes, and a "2026 Engineering Journey" timeline. Uses the GraphQL API when a token is set and the public REST events API otherwise. The data is cached with ISR for 6 hours.
- **Contact**: a Zod + React Hook Form form posting to `/api/contact`, which validates the input, uses a honeypot field, rate-limits with Upstash Redis (or an in-memory limiter) and sends mail through Resend. Also includes a Cal.com booking embed (15-min / 30-min) and one-click copy buttons with toasts.
- **SEO**: `generateMetadata` on every route, OpenGraph images for the home page and each case study, `sitemap.xml` and `robots.txt`.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL used in metadata, the sitemap and OpenGraph |
| `GITHUB_TOKEN` | Enables the GraphQL contribution calendar. **Strongly recommended:** without it, the public API's limit of 60 requests/hour can leave the widget empty |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Contact form email delivery. In development, messages are logged to the console instead |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Rate limiting shared across all server instances (optional) |

## Personalise before deploying

1. `src/content/site.ts`: email, LinkedIn, Cal.com username and location (marked `TODO`).
2. `src/content/projects/*.ts`: replace the three **placeholder** case studies with real projects, then remove `placeholder: true`. Until then, each page shows a warning banner.
3. `src/content/journey.ts`: your real 2026 milestones.
4. `public/resume.pdf`: add your resume.
5. In Cal.com, create `15min` and `30min` event types (or change the slugs in `site.ts`).

## Project structure

```
src/
├── app/
│   ├── page.tsx                      # Landing page (ISR, 6h)
│   ├── projects/[slug]/              # Case study page + OpenGraph image
│   ├── api/github/route.ts           # Cached GitHub activity JSON
│   ├── api/contact/route.ts          # Validated, rate-limited contact handler
│   ├── sitemap.ts, robots.ts, opengraph-image.tsx
├── components/
│   ├── ui/                           # Button, Badge, Card, Tabs, CopyButton
│   ├── architecture/                 # Interactive Mermaid diagram
│   ├── github/                       # Heatmap + activity section
│   ├── contact/                      # Form, Cal.com embed
│   └── sections/                     # Hero, projects grid, skill matrix
├── content/                          # site.ts, skills.ts, journey.ts, projects/
└── lib/                              # github.ts, validations.ts, rate-limit.ts, og.tsx
```

## Deploy

Push to GitHub and import the repo into Vercel, then set the environment variables above and add your domain.
