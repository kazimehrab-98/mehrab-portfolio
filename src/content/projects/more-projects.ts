import type { Project } from "./types";

export const taskflow: Project = {
  slug: "taskflow",
  placeholder: true,
  title: "TaskFlow — Project Management",
  summary: "A collaborative task board with team workspaces, real-time updates, and a NestJS API backed by PostgreSQL.",
  year: "2026",
  role: "Solo — design, backend, frontend, deployment",
  stack: ["React", "TypeScript", "NestJS", "PostgreSQL", "Redis", "WebSockets"],
  links: {},
  architecture: {
    diagram: 'flowchart LR\n  client["React App"] --> api["NestJS API"]\n  api --> db[("PostgreSQL")]\n  api --> cache[("Redis")]',
    nodes: {
      client: { label: "React App", description: "Team workspaces and interactive task boards." },
      api: { label: "NestJS API", description: "Manages tasks, permissions, and live updates." },
      db: { label: "PostgreSQL", description: "Stores teams, projects, and tasks." },
      cache: { label: "Redis", description: "Supports live updates and frequently accessed data." },
    },
  },
  problem: { statement: "Teams need a shared place to organize work and follow progress.", constraints: ["Keep task updates visible to collaborators", "Restrict access to team workspaces"] },
  data: [{ title: "Data model", points: ["Projects belong to workspaces, and tasks belong to projects.", "Workspace membership controls access to shared data."] }],
  challenges: [{ challenge: "Keeping boards in sync across sessions.", resolution: "Broadcast task changes to connected workspace members." }],
};

export const stockwatch: Project = {
  slug: "stockwatch",
  placeholder: true,
  title: "StockWatch — Inventory Dashboard",
  summary: "An inventory management dashboard with stock alerts, product tracking, and a Node.js API backed by MySQL.",
  year: "2026",
  role: "Solo — design, backend, frontend, deployment",
  stack: ["Next.js", "TypeScript", "Node.js", "MySQL", "Prisma", "Redis"],
  links: {},
  architecture: {
    diagram: 'flowchart LR\n  client["Next.js Dashboard"] --> api["Node.js API"]\n  api --> db[("MySQL")]\n  api --> cache[("Redis")]',
    nodes: {
      client: { label: "Next.js Dashboard", description: "Displays inventory levels and alerts." },
      api: { label: "Node.js API", description: "Handles product and stock operations." },
      db: { label: "MySQL", description: "Stores products and stock movements." },
      cache: { label: "Redis", description: "Caches frequently requested inventory summaries." },
    },
  },
  problem: { statement: "Small teams need a clear view of stock levels and upcoming shortages.", constraints: ["Track stock changes consistently", "Surface low-stock items promptly"] },
  data: [{ title: "Inventory model", points: ["Stock movements provide a history of inventory changes.", "Product thresholds identify items that need attention."] }],
  challenges: [{ challenge: "Preventing inconsistent stock levels during concurrent updates.", resolution: "Use database transactions for stock adjustments." }],
};

export const booknest: Project = {
  slug: "booknest",
  placeholder: true,
  title: "BookNest — Appointment Booking",
  summary: "A scheduling platform for managing availability and bookings, built with React, Express, and MongoDB.",
  year: "2026",
  role: "Solo — design, backend, frontend, deployment",
  stack: ["React", "TypeScript", "Express.js", "MongoDB", "Node.js", "Redis"],
  links: {},
  architecture: {
    diagram: 'flowchart LR\n  client["React App"] --> api["Express API"]\n  api --> db[("MongoDB")]\n  api --> cache[("Redis")]',
    nodes: {
      client: { label: "React App", description: "Lets customers browse availability and book appointments." },
      api: { label: "Express API", description: "Manages schedules, bookings, and access." },
      db: { label: "MongoDB", description: "Stores service details, availability, and bookings." },
      cache: { label: "Redis", description: "Caches available time slots." },
    },
  },
  problem: { statement: "Service providers need an easy way to manage appointments online.", constraints: ["Show current availability", "Prevent overlapping bookings"] },
  data: [{ title: "Booking model", points: ["Availability defines the time slots offered by each provider.", "Bookings connect customers with a specific service and time."] }],
  challenges: [{ challenge: "Avoiding conflicting reservations.", resolution: "Check availability and enforce booking uniqueness when saving." }],
};
