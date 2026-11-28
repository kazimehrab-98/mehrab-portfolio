export type SkillCategory = {
  title: string;
  description: string;
  skills: { name: string; detail?: string }[];
};

/** Projects that use a skill are derived automatically from each project's `stack`. */
export const skillMatrix: SkillCategory[] = [
  {
    title: "Frontend",
    description: "Server-first React apps that are fast, accessible and typed end-to-end.",
    skills: [
      { name: "React" },
      { name: "Next.js", detail: "App Router, SSR/ISR, Server Actions" },
      { name: "TypeScript" },
      { name: "JavaScript", detail: "ES2015+" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    description: "Modular, testable APIs with clear boundaries and validated inputs.",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "NestJS", detail: "Modules, Guards, Pipes" },
      { name: "REST" },
      { name: "GraphQL" },
    ],
  },
  {
    title: "Data & Infrastructure",
    description: "Schemas, indexes and caches chosen for the access pattern, not by habit.",
    skills: [
      { name: "PostgreSQL", detail: "Relational modeling, indexing" },
      { name: "Prisma" },
      { name: "MongoDB", detail: "Document schemas, aggregation" },
      { name: "Redis", detail: "Caching, rate limiting, sessions" },
      { name: "Docker" },
    ],
  },
];
