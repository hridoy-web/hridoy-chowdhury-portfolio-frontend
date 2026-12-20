import type {
  DeliveryStep,
  JourneyItem,
  PortfolioProfile,
  SpecItem,
  StackCategory,
} from "@/features/portfolio/types/portfolio.types";

export const PROFILE_DATA: PortfolioProfile = {
  name: "Hridoy Chowdhury",
  positioning:
    "Hridoy Chowdhury — Full-Stack TypeScript & Next.js Software Engineer in Chattogram, Bangladesh",
  headline: "I build production-grade web systems that stay fast and correct under load.",
  valueProp:
    "Full-stack TypeScript with Next.js, Express and PostgreSQL or MongoDB. Server-side pricing, atomic inventory and measured performance, shipped on real traffic.",
  aboutParagraphs: [
    "I run KineFelen, a live e-commerce store, so my backend decisions meet real orders, real couriers and real refunds. Pricing, stock and coupons are decided on the server, never trusted from the browser.",
    "I structure backends as modular layers: route, controller, service, repository, validation. On the relational side I design PostgreSQL schemas to 3NF and add indexes from actual query plans rather than guesses.",
    "I study BBA Honors in Management, which shapes how I scope work: every feature should justify its cost, protect margin and be explainable to a non-technical owner.",
  ],
  availabilityLabel: "Open to Full-Stack Roles & Selected Client Projects",
  replyPromise: "Replies within 24 hours",
} as const;

export const SPEC_STRIP_DATA: readonly SpecItem[] = [
  { key: "ROLE", value: "Full-Stack TypeScript Engineer" },
  { key: "PRIMARY STACK", value: "Next.js, Express, PostgreSQL, MongoDB" },
  { key: "CURRENT FOCUS", value: "Backend engineering and PostgreSQL systems" },
  { key: "AVAILABILITY", value: "Open to roles and client projects" },
] as const;

export const CORE_STACK_DATA: readonly StackCategory[] = [
  {
    name: "INTERFACE",
    items: ["TypeScript", "Next.js (App Router)", "React", "Tailwind CSS", "shadcn/ui"],
  },
  {
    name: "SERVER & API",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Zod Validation",
      "Modular Layered Architecture",
    ],
  },
  {
    name: "DATABASE",
    items: ["PostgreSQL (SQL, 3NF, Indexing)", "MongoDB", "Mongoose", "Prisma"],
  },
  {
    name: "AUTH, PAYMENTS & WORKFLOW",
    items: ["BetterAuth", "JWT & RBAC", "Stripe", "Cloudinary", "pnpm", "Git & GitHub"],
  },
] as const;

export const JOURNEY_DATA: readonly JourneyItem[] = [
  {
    id: "ph-level-2",
    period: "Oct 2026 – Present",
    dateTime: "2026-10",
    title: "Programming Hero Level-2",
    detail: "Backend Engineering, PostgreSQL & AI Systems Track",
  },
  {
    id: "shipped-systems",
    period: "2026",
    dateTime: "2026",
    title: "Shipped Production Systems",
    detail: "KineFelen Live E-Commerce & PrepareJob (Team Lead)",
  },
  {
    id: "ph-level-1",
    period: "Jan",
    dateTime: "2026-01",
    endPeriod: "Aug 2026",
    endDateTime: "2026-08",
    title: "Completed Programming Hero Level-1",
    detail: "Full-Stack MERN & Next.js",
  },
  {
    id: "bba",
    period: "Ongoing",
    dateTime: "2023",
    title: "BBA Honors in Management",
    detail: "Chattogram, Bangladesh",
  },
] as const;

export const DELIVERY_PROCESS_DATA: readonly DeliveryStep[] = [
  {
    index: "01",
    title: "Scope & Architecture",
    detail: "We agree on features, data model and a fixed delivery plan before any code.",
  },
  {
    index: "02",
    title: "Modular Build & Weekly Previews",
    detail: "You see a working preview every week and can change direction early.",
  },
  {
    index: "03",
    title: "Launch, Speed & Handover",
    detail: "Production deploy, performance check and documented handover.",
  },
] as const;
