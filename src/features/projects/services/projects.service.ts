import { cacheLife, cacheTag } from "next/cache";

import { PROJECTS_DATA } from "@/features/projects/data/projects.data";
import type { ProjectCaseStudy } from "@/features/projects/types/projects.types";

export async function getFeaturedProjects(): Promise<readonly ProjectCaseStudy[]> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");
  return PROJECTS_DATA;
}

export async function getProjectBySlug(slug: string): Promise<ProjectCaseStudy | null> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");
  return PROJECTS_DATA.find((project) => project.slug === slug) ?? null;
}

export async function getAllProjectSlugs(): Promise<readonly string[]> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");
  return PROJECTS_DATA.map((project) => project.slug);
}

export async function getNextProject(slug: string): Promise<ProjectCaseStudy | null> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");
  const current = PROJECTS_DATA.findIndex((project) => project.slug === slug);
  if (current === -1) return null;
  return PROJECTS_DATA[(current + 1) % PROJECTS_DATA.length] ?? null;
}
