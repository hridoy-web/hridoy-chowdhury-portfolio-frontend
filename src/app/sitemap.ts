import type { MetadataRoute } from "next";
import { cacheLife, cacheTag } from "next/cache";

import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { getAllProjectSlugs } from "@/features/projects/services/projects.service";

const LAST_MODIFIED = "2026-12-20";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");
  cacheTag("projects");

  const slugs = await getAllProjectSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_CONFIG.url,
      lastModified: LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_CONFIG.url}${ROUTES.contact}`,
      lastModified: LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = slugs.map((slug) => ({
    url: `${SITE_CONFIG.url}${ROUTES.work(slug)}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  return [...staticRoutes, ...caseStudyRoutes];
}
