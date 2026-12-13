/**
 * Single source of truth for personal details.
 * Replace every value marked TODO before deploying.
 */
export const site = {
  name: "Mehrab Hossain",
  role: "Full-Stack Software Engineer",
  tagline:
    "I design and ship end-to-end products with TypeScript — from React/Next.js interfaces to NestJS APIs backed by PostgreSQL, MySQL, MongoDB, and Redis.",
  location: "Bangladesh", // TODO: confirm (and add "open to remote" etc. if relevant)
  buildingSince: "2026-01-01",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  githubUsername: "kazimehrab-98",
  links: {
    email: "you@example.com", // TODO
    github: "https://github.com/kazimehrab-98",
    facebook: "https://www.facebook.com/kazimehrab.hossain.98",
    instagram: "https://www.instagram.com/kazimehrabhossain.011/",
    linkedin: "https://www.linkedin.com/in/kazi-mehrab-hossain-048867377/",
    resume: "/resume.pdf", // TODO: drop your PDF into /public/resume.pdf
  },
  /** Cal.com username + event slugs. Create both event types in Cal.com. */
  cal: {
    username: "your-cal-username", // TODO
    events: [
      { slug: "15min", label: "15-min Intro Chat", duration: 15 },
      { slug: "30min", label: "30-min Technical Interview", duration: 30 },
    ],
  },
} as const;

export type Site = typeof site;
