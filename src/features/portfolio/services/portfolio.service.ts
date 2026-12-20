import { cacheLife, cacheTag } from "next/cache";

import {
  CORE_STACK_DATA,
  DELIVERY_PROCESS_DATA,
  JOURNEY_DATA,
  PROFILE_DATA,
  SPEC_STRIP_DATA,
} from "@/features/portfolio/data/portfolio.data";
import type {
  DeliveryStep,
  JourneyItem,
  PortfolioProfile,
  SpecItem,
  StackCategory,
} from "@/features/portfolio/types/portfolio.types";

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
