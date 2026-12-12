import type { Project } from "./types";
import { devpulse } from "./devpulse";
import { shopline } from "./shopline";
import { chatrelay } from "./chatrelay";
import { taskflow, stockwatch, booknest } from "./more-projects";

export type { Project } from "./types";

/** Order here = order on the site. Add a new file and register it here. */
export const projects: Project[] = [devpulse, shopline, chatrelay, taskflow, stockwatch, booknest];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectsUsing(skill: string) {
  return projects.filter((p) => p.stack.some((s) => s.toLowerCase() === skill.toLowerCase()));
}
