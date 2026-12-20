import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/constants/site";

const DISALLOWED_PATHS = ["/api/", "/admin/", "/dashboard/"];

const EXPLICIT_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "PerplexityBot",
  "ClaudeBot",
  "GPTBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: EXPLICIT_CRAWLERS,
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOWED_PATHS,
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
