export type TradeoffSection = {
  /** Short heading, e.g. "Why PostgreSQL over MongoDB" */
  title: string;
  points: string[];
};

export type Endpoint = {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  path: string;
  summary: string;
  auth?: boolean;
  request?: string;
  response?: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  /** Renders a visible "placeholder" banner until you replace it with a real project. */
  placeholder?: boolean;
  year: string;
  role: string;
  stack: string[];
  links: { live?: string; repo?: string };
  metrics?: { label: string; value: string }[];
  /**
   * Mermaid flowchart source. Every node id used in the diagram should have an
   * entry in `nodes` so it can be inspected (click / keyboard) on the page.
   */
  architecture: {
    diagram: string;
    nodes: Record<string, { label: string; description: string }>;
  };
  problem: { statement: string; constraints: string[] };
  data: TradeoffSection[];
  challenges: { challenge: string; resolution: string }[];
  api?: Endpoint[];
};
