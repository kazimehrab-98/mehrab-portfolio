import type { Project } from "./types";

export const chatrelay: Project = {
  slug: "chatrelay",
  placeholder: true,
  title: "ChatRelay — Real-time Messaging",
  summary:
    "Horizontally scalable chat built on NestJS WebSocket gateways, Redis pub/sub fan-out and PostgreSQL message history.",
  year: "2026",
  role: "Solo — backend focus",
  stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis", "React", "GraphQL", "Docker"],
  links: { repo: "https://github.com/kazimehrab-98" },
  architecture: {
    diagram: [
      "flowchart LR",
      '  c1["Client A"] <-->|WebSocket| g1["Gateway #1"]',
      '  c2["Client B"] <-->|WebSocket| g2["Gateway #2"]',
      '  g1 <--> ps[("Redis Pub/Sub")]',
      "  g2 <--> ps",
      '  g1 --> pg[("PostgreSQL")]',
      "  g2 --> pg",
    ].join("\n"),
    nodes: {
      c1: { label: "Client A", description: "React client with optimistic sends and reconnect backoff." },
      c2: { label: "Client B", description: "Connected to a different gateway instance." },
      g1: { label: "Gateway #1", description: "NestJS WebSocket gateway; JWT verified in a Guard on handshake." },
      g2: { label: "Gateway #2", description: "Identical instance; any number can run behind a load balancer." },
      ps: { label: "Redis Pub/Sub", description: "Fans messages out across instances so rooms span servers." },
      pg: { label: "PostgreSQL", description: "Message history, keyset-paginated by (room_id, id)." },
    },
  },
  problem: {
    statement: "Chat rooms whose members are connected to different server instances.",
    constraints: ["No dependency on sticky sessions", "Ordered history per room", "Presence that survives reconnects"],
  },
  data: [
    {
      title: "Storage choices",
      points: [
        "PostgreSQL for history: ordered and relational (users, rooms, memberships).",
        "Redis for ephemeral state: presence sets with TTL heartbeats, plus pub/sub.",
      ],
    },
  ],
  challenges: [
    {
      challenge: "Messages were delivered twice after a reconnect.",
      resolution: "Client-generated message IDs and a last-seen cursor replayed on reconnect.",
    },
  ],
};
