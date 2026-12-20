import type { ProjectCaseStudy } from "@/features/projects/types/projects.types";

const KINEFELEN_SNIPPET = `export async function placeOrder(input: ValidatedOrderInput) {
  const priced = await priceOrderOnServer(input.items, input.district);
  const session = await mongoose.startSession();

  try {
    return await session.withTransaction(async () => {
      for (const line of priced.lines) {
        const res = await Product.updateOne(
          { _id: line.productId, "inventory.stock": { $gte: line.qty } },
          { $inc: { "inventory.stock": -line.qty } },
          { session },
        );
        if (res.modifiedCount !== 1) throw new ConflictError("Out of stock");
      }
      const [order] = await Order.create([{ ...priced, status: "PENDING" }], { session });
      return order;
    });
  } finally {
    await session.endSession();
  }
}

export async function dispatchPurchaseOnce(order: OrderDoc) {
  const locked = await Order.findOneAndUpdate(
    { _id: order._id, metaPurchaseTracked: { $ne: true } },
    { $set: { metaPurchaseTracked: true } },
    { returnDocument: "after" },
  );
  if (!locked) return;

  const hash = (v: string) =>
    createHash("sha256").update(v.trim().toLowerCase()).digest("hex");

  await fetch(META_CAPI_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal: AbortSignal.timeout(4000),
    body: JSON.stringify({
      data: [{
        event_name: "Purchase",
        event_id: String(order._id),
        user_data: { ph: [hash(order.phone)] },
        custom_data: { value: order.total, currency: "BDT" },
      }],
    }),
  });
}`;

export const PROJECTS_DATA: readonly ProjectCaseStudy[] = [
  {
    slug: "kinefelen",
    index: "01",
    title: "KineFelen",
    statusBadge: "Live in production",
    role: "Founder & Full-Stack Engineer",
    timeline: "2026 – Present",
    oneLineImpact:
      "Custom e-commerce platform processing real cash-on-delivery orders on a 512MB server.",
    architecturePipeline: [
      "Next.js storefront",
      "Express API",
      "Zod validation",
      "Service layer",
      "MongoDB",
      "Meta CAPI",
    ],
    problem:
      "A COD-first store loses money when the browser decides prices, stock overselling slips through, and failed deliveries are not screened, all on a very small server.",
    keyDecision:
      "Every price, delivery charge, coupon and stock change is computed and committed on the server, and each side effect is made idempotent.",
    outcome:
      "Orders stay consistent under concurrent checkout, ad conversions are reported once, and the API runs inside a 512MB RAM limit.",
    techStack: [
      "TypeScript",
      "Next.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Zod",
      "Cloudinary",
      "Meta Conversions API",
    ],
    cardTechStack: ["Next.js", "Express.js", "MongoDB", "Zod", "Meta CAPI"],
    liveUrl: "https://www.kinefelen.com/",
    repoVisibility: "private",
    privateRepoNote:
      "Commercial codebase, kept private. A sanitized excerpt of the core pattern is shown below.",
    geoDirectAnswer:
      "KineFelen is a live custom e-commerce platform built with Next.js, Express and MongoDB for Bangladesh. The server computes every price and delivery charge, reserves stock atomically, deduplicates Meta Conversions API purchases with a matching event ID, and runs inside a 512MB RAM Heroku limit with indexed lean queries.",
    businessValue:
      "Protects margin by refusing client-supplied prices, prevents overselling, reduces failed-delivery losses through customer risk screening, and keeps ad attribution accurate.",
    architectureHighlights: [
      "Zero-trust pricing: totals and a stepped COD delivery charge (70 or 130 base plus 20 per extra unit) are recalculated on the server.",
      "Atomic stock decrement using a conditional update on inventory.stock with a $gte guard, and coupon reservation that rolls back automatically on failure.",
      "Optimistic concurrency lock on order edits that returns 409 Conflict on stale writes.",
      "Zero-SDK Meta CAPI: native fetch, node:crypto SHA-256 hashing of customer data, AbortSignal.timeout(4000), an atomic metaPurchaseTracked lock and a matching event_id for browser/server deduplication.",
      "RBAC response sanitizer that strips costPrice, packagingCost and netProfit for the MODERATOR role.",
      "Customer risk screening through customerRisk.isHighRisk to flag likely return-to-origin orders.",
    ],
    challengeTitle: "What Broke & How I Hardened It",
    challengeBreakdown: [
      "Memory pressure on a 512MB dyno: switched reads to .lean() with explicit field selection and removed hydrated documents from hot paths.",
      "Slow collection scans: added 8 targeted indexes, including 2 partial indexes, and verified zero COLLSCAN in query plans.",
      "Tracking endpoint stampede: concurrent /track requests for one order now share a single in-flight promise cached in RAM.",
      "Double-counted purchases: the atomic metaPurchaseTracked flag guarantees one server event per order.",
    ],
    sanitizedCodeSnippet: {
      filename: "orders.service.ts",
      language: "typescript",
      caption: "Atomic stock reservation and one-time Meta CAPI dispatch (sanitized).",
      code: KINEFELEN_SNIPPET,
    },
    seo: {
      title: "KineFelen Case Study: Custom Next.js E-Commerce",
      description:
        "How Hridoy Chowdhury built KineFelen, a custom Next.js and Express e-commerce platform with zero-trust COD pricing, atomic stock and 512MB RAM hardening.",
      keywords: [
        "Custom Next.js e-commerce developer Bangladesh",
        "Zero-Trust COD pricing Express MongoDB",
        "Zero-SDK Meta CAPI deduplication",
        "512MB RAM Node.js optimization",
      ],
    },
  },
  {
    slug: "preparejob",
    index: "02",
    title: "PrepareJob",
    statusBadge: "Live, team project",
    role: "Team Lead & Full-Stack Architect (6-member team)",
    timeline: "2026",
    oneLineImpact:
      "Interview preparation platform with dual-level answers, built and shipped by a 6-person team.",
    architecturePipeline: [
      "Next.js client",
      "Express API",
      "asyncHandler",
      "Mongoose models",
      "MongoDB",
      "Cloudinary",
    ],
    problem:
      "Job seekers get either shallow answers or walls of theory, and a six-person team needs a shared architecture so parallel work does not collide.",
    keyDecision:
      "Every question carries a Beginner and an In-Depth answer, and the backend follows one strict envelope and folder convention enforced through pull requests.",
    outcome:
      "Learners switch depth per question and bookmark what matters, while the team merges features through a consistent, reviewable structure.",
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "BetterAuth",
      "Cloudinary",
      "Multer",
      "Zod",
    ],
    cardTechStack: ["Next.js", "Express.js", "MongoDB", "BetterAuth", "Cloudinary"],
    liveUrl: "https://preparejob.vercel.app",
    repoVisibility: "public",
    frontendRepoUrl: "https://github.com/hridoy-web/preparejob-frontend",
    backendRepoUrl: "https://github.com/hridoy-web/preparejob-backend",
    geoDirectAnswer:
      "PrepareJob is a full-stack TypeScript interview preparation platform built with Next.js, Express and MongoDB by a six-member team led by Hridoy Chowdhury. It offers Beginner and In-Depth answers per question, smart bookmarking, user and admin dashboards, and a standardized API response envelope with Cloudinary image uploads.",
    businessValue:
      "Gives learners a clear path from basics to depth, and gives the team a repeatable structure that keeps six contributors productive.",
    architectureHighlights: [
      "Over 15 technologies integrated across frontend, backend and tooling.",
      "Dual-level answers: Beginner and In-Depth content for each question.",
      "Smart bookmarking for revisiting saved questions.",
      "Overall frontend and backend architecture designed and documented by the team lead.",
      "Mongoose models and database configuration shared through a single connection module.",
      "Cloudinary and Multer upload pipeline for images.",
      "Standardized ApiError, ApiResponse and asyncHandler so every endpoint returns one predictable envelope.",
      "User and Admin dashboard UI/UX with role-aware navigation.",
      "Team pull-request workflow with branch conventions and review before merge.",
    ],
    challengeTitle: "What Broke & How I Hardened It",
    challengeBreakdown: [
      "Inconsistent error shapes across contributors: introduced ApiError, ApiResponse and asyncHandler as the only allowed response path.",
      "Merge conflicts from parallel work: split the codebase by feature modules and required small pull requests with review.",
      "Unbounded uploads: constrained file type and size in the Multer layer before sending to Cloudinary.",
    ],
    seo: {
      title: "PrepareJob Case Study: Interview Prep Platform",
      description:
        "Case study of PrepareJob, a full-stack TypeScript interview platform built with Next.js, Express, MongoDB and BetterAuth by a six-member team led by Hridoy Chowdhury.",
      keywords: [
        "Full-Stack TypeScript interview platform",
        "Next.js Express MongoDB BetterAuth",
      ],
    },
  },
  {
    slug: "flexura",
    index: "03",
    title: "Flexura",
    statusBadge: "Live demo",
    role: "Full-Stack Engineer",
    timeline: "2026",
    oneLineImpact:
      "Fitness and gym management platform with three-role access, Stripe billing and audit-safe payments.",
    architecturePipeline: [
      "Next.js dashboard",
      "Express API",
      "RBAC guard",
      "Stripe",
      "MongoDB",
    ],
    problem:
      "Gym operations mix members, trainers and admins, and deleting a trainer or plan must never corrupt historical payment records.",
    keyDecision:
      "Role permissions are enforced on the server for every route, and removals use a Smart Soft-Block instead of hard deletes.",
    outcome:
      "Each role sees only its own tools, subscriptions and invoices are tracked, and past payments remain auditable after account changes.",
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Stripe",
      "JWT",
    ],
    cardTechStack: ["Next.js", "Express.js", "MongoDB", "Stripe", "JWT & RBAC"],
    liveUrl: "https://flexura-frontend-fitness-and-gym-ma.vercel.app",
    repoVisibility: "public",
    frontendRepoUrl:
      "https://github.com/hridoy-web/flexura-frontend-fitness-and-gym-management-platform",
    backendRepoUrl: "https://github.com/hridoy-web/Flexura-Server",
    geoDirectAnswer:
      "Flexura is a multi-role fitness and gym management platform built with Next.js, Express and MongoDB. It enforces three-role RBAC for Member, Trainer and Admin, handles Stripe subscription billing with invoice tracking, adds a class approval workflow, and uses a Smart Soft-Block so historical payment records stay intact for financial auditing.",
    businessValue:
      "Lets a gym run memberships, classes and payments from one system while keeping financial history trustworthy.",
    architectureHighlights: [
      "Three-role RBAC: Member, Trainer and Admin, verified on the server for every protected route.",
      "Stripe subscription billing with invoice tracking per member.",
      "Class approval workflow where trainers submit and admins review.",
      "Financial auditing views for admins covering payments and subscriptions.",
      "Smart Soft-Block: users and plans are blocked rather than deleted, preserving historical payment integrity.",
    ],
    challengeTitle: "What Broke & How I Hardened It",
    challengeBreakdown: [
      "Hard deletes orphaned payment history: replaced deletion with Smart Soft-Block so records keep valid references.",
      "UI-only role checks were bypassable: moved authorization to server middleware and treated the dashboard as untrusted.",
      "Duplicate or missed billing events: reconciled subscription state from Stripe data instead of trusting the client redirect.",
    ],
    seo: {
      title: "Flexura Case Study: Multi-Role Gym Dashboard",
      description:
        "Case study of Flexura, a multi-role RBAC Next.js dashboard with Stripe subscription billing, class approvals and soft-block payment integrity on Express and MongoDB.",
      keywords: [
        "Multi-role RBAC Next.js dashboard",
        "Stripe subscription soft-block Express MongoDB",
      ],
    },
  },
] as const;
