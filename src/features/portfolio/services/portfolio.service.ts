import { access } from "node:fs/promises";
import path from "node:path";

import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";

import { SITE_CONFIG } from "@/constants/site";
import {
  CORE_STACK_DATA,
  DELIVERY_PROCESS_DATA,
  JOURNEY_DATA,
  PROFILE_DATA,
  SPEC_STRIP_DATA,
} from "@/features/portfolio/data/portfolio.data";
import type {
  DeliveryStep,
  GitHubProof,
  JourneyItem,
  PortfolioProfile,
  SpecItem,
  StackCategory,
} from "@/features/portfolio/types/portfolio.types";

const GITHUB_API_URL = "https://api.github.com/users/hridoy-web";
const GITHUB_REQUEST_TIMEOUT_MS = 4000;

const githubUserSchema = z.object({
  login: z.string().min(1),
  html_url: z.url(),
  public_repos: z.number().int().nonnegative(),
  followers: z.number().int().nonnegative(),
});

const GITHUB_PROOF_FALLBACK: GitHubProof = {
  handle: "@hridoy-web",
  profileUrl: SITE_CONFIG.socials.github,
  publicRepos: null,
  followers: null,
  statusLabel: "Active on GitHub",
  activitySummary:
    "Public TypeScript, Next.js and Express repositories with live production commit history.",
  isLive: false,
};

export async function getPortfolioProfile(): Promise<PortfolioProfile> {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  return PROFILE_DATA;
}

export async function getSpecStrip(): Promise<readonly SpecItem[]> {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  return SPEC_STRIP_DATA;
}

export async function getCoreStack(): Promise<readonly StackCategory[]> {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  return CORE_STACK_DATA;
}

export async function getJourneyTimeline(): Promise<readonly JourneyItem[]> {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  return JOURNEY_DATA;
}

export async function getDeliveryProcess(): Promise<readonly DeliveryStep[]> {
  "use cache";
  cacheLife("days");
  cacheTag("profile");
  return DELIVERY_PROCESS_DATA;
}

export async function getResumeAvailability(): Promise<boolean> {
  "use cache";
  cacheLife("hours");
  cacheTag("profile");

  const relativePath = SITE_CONFIG.resumePath.replace(/^\/+/, "");
  const absolutePath = path.join(process.cwd(), "public", relativePath);

  try {
    await access(absolutePath);
    return true;
  } catch {
    return false;
  }
}

export async function getGitHubProof(): Promise<GitHubProof> {
  "use cache";
  cacheLife("hours");
  cacheTag("github");

  try {
    const response = await fetch(GITHUB_API_URL, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "hridoychowdhury-portfolio",
      },
      signal: AbortSignal.timeout(GITHUB_REQUEST_TIMEOUT_MS),
    });

    if (!response.ok) {
      return GITHUB_PROOF_FALLBACK;
    }

    const raw: unknown = await response.json();
    const parsed = githubUserSchema.safeParse(raw);

    if (!parsed.success) {
      return GITHUB_PROOF_FALLBACK;
    }

    const { login, html_url, public_repos, followers } = parsed.data;
    // Allow only verified GitHub HTTPS profile URLs
    const safeUrl = html_url.startsWith("https://github.com/")
      ? html_url
      : SITE_CONFIG.socials.github;
    const repoLabel =
      public_repos === 1 ? "1 public repository" : `${public_repos} public repositories`;

    return {
      handle: `@${login}`,
      profileUrl: safeUrl,
      publicRepos: public_repos,
      followers,
      statusLabel: "Shipping Publicly",
      activitySummary: `${repoLabel} across TypeScript, Next.js, Express and database systems.`,
      isLive: true,
    };
  } catch {
    return GITHUB_PROOF_FALLBACK;
  }
}
