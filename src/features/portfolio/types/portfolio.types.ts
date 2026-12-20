export const SPEC_KEYS = ["ROLE", "PRIMARY STACK", "CURRENT FOCUS", "AVAILABILITY"] as const;
export type SpecKey = (typeof SPEC_KEYS)[number];

export const STACK_CATEGORY_NAMES = [
  "INTERFACE",
  "SERVER & API",
  "DATABASE",
  "AUTH, PAYMENTS & WORKFLOW",
] as const;
export type StackCategoryName = (typeof STACK_CATEGORY_NAMES)[number];

export interface SpecItem {
  readonly key: SpecKey;
  readonly value: string;
}

export interface StackCategory {
  readonly name: StackCategoryName;
  readonly items: readonly string[];
}

export interface JourneyItem {
  readonly id: string;
  readonly period: string;
  readonly dateTime?: string;
  readonly endPeriod?: string;
  readonly endDateTime?: string;
  readonly title: string;
  readonly detail: string;
}

export interface GitHubProof {
  readonly handle: string;
  readonly profileUrl: string;
  readonly publicRepos: number | null;
  readonly followers: number | null;
  readonly statusLabel: string;
  readonly activitySummary: string;
  readonly isLive: boolean;
}

export interface DeliveryStep {
  readonly index: "01" | "02" | "03";
  readonly title: string;
  readonly detail: string;
}

export interface PortfolioProfile {
  readonly name: string;
  readonly positioning: string;
  readonly headline: string;
  readonly valueProp: string;
  readonly aboutParagraphs: readonly [string, string, string];
  readonly availabilityLabel: string;
  readonly replyPromise: string;
}
