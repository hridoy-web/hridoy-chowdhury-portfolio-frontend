export const REPO_VISIBILITY = ["public", "private"] as const;
export type RepoVisibility = (typeof REPO_VISIBILITY)[number];

export type ProjectIndex = "01" | "02" | "03";

export interface CodeSnippet {
  readonly filename: string;
  readonly language: "typescript" | "javascript";
  readonly caption: string;
  readonly code: string;
}

export interface ProjectSeo {
  readonly title: string;
  readonly description: string;
  readonly keywords: readonly string[];
}

export interface ProjectCaseStudy {
  readonly slug: string;
  readonly index: ProjectIndex;
  readonly title: string;
  readonly statusBadge: string;
  readonly role: string;
  readonly timeline: string;
  readonly oneLineImpact: string;
  readonly architecturePipeline: readonly string[];
  readonly problem: string;
  readonly keyDecision: string;
  readonly outcome: string;
  readonly techStack: readonly string[];
  readonly cardTechStack: readonly string[];
  readonly liveUrl: string;
  readonly repoVisibility: RepoVisibility;
  readonly frontendRepoUrl?: string;
  readonly backendRepoUrl?: string;
  readonly privateRepoNote?: string;
  readonly geoDirectAnswer: string;
  readonly businessValue: string;
  readonly architectureHighlights: readonly string[];
  readonly challengeTitle: string;
  readonly challengeBreakdown: readonly string[];
  readonly sanitizedCodeSnippet?: CodeSnippet;
  readonly seo: ProjectSeo;
}
