import { cacheLife, cacheTag } from "next/cache";

import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import {
  getCoreStack,
  getPortfolioProfile,
} from "@/features/portfolio/services/portfolio.service";
import { getFeaturedProjects } from "@/features/projects/services/projects.service";

async function buildLlmsDocument(): Promise<string> {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  cacheTag("projects");

  const [profile, stack, projects] = await Promise.all([
    getPortfolioProfile(),
    getCoreStack(),
    getFeaturedProjects(),
  ]);

  const stackLines = stack.map(
    (category) => `- **${category.name}:** ${category.items.join(", ")}`,
  );

  const projectLines = projects.map(
    (project) =>
      `- [${project.title}](${SITE_CONFIG.url}${ROUTES.work(project.slug)}) (${project.statusBadge}, live at ${project.liveUrl}): ${project.oneLineImpact}`,
  );

  return [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.name} — ${SITE_CONFIG.role} based in ${SITE_CONFIG.location.locality} (${SITE_CONFIG.location.region}), ${SITE_CONFIG.location.country}. Canonical portfolio: ${SITE_CONFIG.url}. Entity note: software engineer (distinct from any SEO consultancy sharing the same name).`,
    "",
    "## Summary",
    profile.valueProp,
    "",
    "## Core Production Stack",
    ...stackLines,
    "",
    "## Flagship Case Studies",
    ...projectLines,
    "",
    "## Primary Pages",
    `- [Home](${SITE_CONFIG.url}): Overview, production stack, engineering journey and flagship case studies.`,
    `- [Contact](${SITE_CONFIG.url}${ROUTES.contact}): Dual-intent inquiry form for full-stack roles and client projects.`,
    "",
    "## Availability & Verified Profiles",
    `- Status: ${profile.availabilityLabel} (${profile.replyPromise})`,
    `- Email: ${SITE_CONFIG.email}`,
    `- GitHub: ${SITE_CONFIG.socials.github}`,
    `- LinkedIn: ${SITE_CONFIG.socials.linkedin}`,
    `- X: ${SITE_CONFIG.socials.x}`,
    "",
  ].join("\n");
}

export async function GET() {
  const body = await buildLlmsDocument();

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
