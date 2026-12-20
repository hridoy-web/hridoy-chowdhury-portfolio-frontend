# AGENTS.md — Master Portfolio Engineering, UI/UX, Performance, Security & SEO Contract (Hridoy Chowdhury)

You MUST read and obey every rule in this contract before creating, editing, or refactoring any file. Shipping legacy syntax, raw colors, broken SSR/Client boundaries, layout shifts, security holes, or incomplete SEO is strictly forbidden.

---

## 1. Tech Stack & Zero-Legacy Discipline
- **Core Stack:** Next.js 16 (App Router), React 19, TypeScript (`strict: true`), Tailwind CSS v4, `shadcn/ui` (`new-york` style).
- **Package Manager:** `pnpm` ONLY. NEVER run `npm`, `npx`, or `yarn`. Always use `pnpm add`, `pnpm dlx`, `pnpm build`.
- **React Compiler:** Enable `reactCompiler: true` in `next.config.ts` (`babel-plugin-react-compiler`). Do NOT clutter components with unnecessary manual `useMemo`/`useCallback`.
- **Motion:** Import ONLY from `motion/react` or `motion/react-m` (`LazyMotion` + `domAnimation`). Wrap app root in `<MotionConfig reducedMotion="user">`. NEVER install or import `framer-motion`.
- **Forms & Validation:** React Hook Form + Zod v4 shared between client form and server route handler.

### Banned Legacy Syntax -> Mandatory Modern Replacement Matrix
NEVER output anything from the left column:

| Ecosystem | BANNED (Legacy / Deprecated) | MANDATORY (2026/2027 Standard) |
| :--- | :--- | :--- |
| **Tailwind v4 Config** | `tailwind.config.js/ts`, `@tailwind base/components/utilities`, `tailwindcss-animate` | `@import "tailwindcss";`, `@import "tw-animate-css";`, `@custom-variant dark (&:is(.dark *));`, `@theme inline` in `globals.css` |
| **Tailwind v4 Sizing & Spacing** | `w-10 h-10`, `space-y-*`, `space-x-*`, `flex-shrink-0`, `flex-grow` | `size-10`, `flex flex-col gap-*` / `grid gap-*`, `shrink-0`, `grow` |
| **Tailwind v4 Colors & Vars** | `bg-opacity-*`, `text-opacity-*`, `border-opacity-*`, `bg-[var(--surface)]` | `bg-accent/50`, `text-foreground/80`, `border-border/20`, `bg-(--surface)` or mapped semantic token |
| **Tailwind v4 Borders, Shadows & Focus** | v3 `shadow-sm` / `rounded-sm` / `blur-sm`, `outline-none`, v3 `ring` (3px), `!text-sm` | `shadow-xs` / `rounded-xs` / `blur-xs`, `outline-hidden`, `ring-3` (in v4 `ring` is 1px), suffix modifier `text-sm!` (avoid `!` altogether) |
| **Tailwind v4 Gradients & Text** | `bg-gradient-to-*`, `overflow-ellipsis` | `bg-linear-to-*` (only if ever required; portfolio avoids gradients), `text-ellipsis` |
| **Next.js 16** | `priority` on `<Image>`, sync `params.slug` / `searchParams.q`, `export const revalidate` / `export const dynamic` with `cacheComponents`, `next/legacy/image`, `middleware.ts` | `preload` + `fetchPriority="high"`, `await params` / `await searchParams`, `"use cache"` + `cacheLife()` + `cacheTag()`, `next/image`, `proxy.ts` (if request proxy is needed) |
| **React 19** | `React.forwardRef`, `useFormState`, `<Ctx.Provider>`, function `defaultProps` | Direct `ref` inside `React.ComponentProps<"element">` + `data-slot="..."`, `useActionState`, `<Ctx value={...}>`, ES6 default params |
| **Zod v4** | `z.object(...).strict()`, `z.string().email()`, `z.string().url()`, `err.errors` | `z.strictObject(...)`, `z.email()`, `z.url()`, `err.issues` |
| **TypeScript** | `enum`, `any`, `@ts-ignore` | `as const` objects + union types, `unknown` with type guards |

---

## 2. Strict Color Consistency & Editorial Visual System
- **Visual Identity:** Swiss Editorial Minimalism — Warm Stone Paper light mode (default), Deep Charcoal Slate dark mode (optional toggle), Deep Ink typography, and ONE accent color (Muted Sage Green).
- **ZERO Raw Colors:** NEVER write hex codes (`#...`), RGB/HSL values, or arbitrary Tailwind palette classes (`bg-gray-100`, `text-slate-500`, `bg-green-200`, `border-zinc-300`) in any `.tsx` file.
- **Semantic Tokens ONLY (defined in `src/app/globals.css` via `@theme inline`):**
  - `--background` / `bg-background`: Light `oklch(0.962 0.008 90)` | Dark `oklch(0.165 0.008 260)`
  - `--surface` / `bg-surface`: Light `oklch(0.985 0.005 90)` | Dark `oklch(0.205 0.010 260)`
  - `--foreground` / `text-foreground`: Light `oklch(0.175 0.010 260)` | Dark `oklch(0.955 0.006 90)`
  - `--muted-foreground` / `text-muted-foreground`: Light `oklch(0.420 0.012 260)` | Dark `oklch(0.740 0.010 90)`
  - `--accent` / `bg-accent`: Light `oklch(0.755 0.078 142)` | Dark `oklch(0.660 0.095 145)`
  - `--accent-foreground` / `text-accent-foreground`: Light `oklch(0.160 0.015 145)` | Dark `oklch(0.140 0.015 145)` (ALWAYS dark ink on Sage Green, NEVER white text)
  - `--status-live` / `bg-status-live`: Light `oklch(0.560 0.145 145)` | Dark `oklch(0.680 0.145 145)` (availability dot & `200 OK` indicator only)
  - `--border` & `--border-strong`: Hairline dividers and crisp 1px pill/card outlines.
- **60-30-10 Rule:** 60% `--background`, 30% `--surface`/`--foreground`/hairlines, max 10% `--accent`.
- **Anti-AI-Slop Guardrail:** NEVER add neon gradients, dark cyberpunk glows, particle backgrounds, heavy 3D canvases, skill progress bars (`React 90%`), fake stats, robotic clichés ("Passionate developer", "Crafting seamless digital experiences"), or decorative emojis in headings/UI/code.

---

## 3. UI/UX Design Patterns, Human Psychology & All-Device Ergonomics
- **Mandatory Design Patterns:**
  - **Z-Pattern (Hero)** & **F-Pattern (Projects / Case Study)** for natural 15-second recruiter scanning.
  - **Hick's Law:** Max 4 top navigation links (`Projects`, `Stack`, `About`, `Contact`), max 4 skill categories, max 3 flagship projects on Home.
  - **Fitts's Law:** Every button, link, tab, and icon trigger MUST have at least `44x44px` touch target (`min-h-11 min-w-11`).
  - **Progressive Disclosure:** Homepage rows show scannable `PROBLEM / KEY DECISION / OUTCOME` + preview window; deep architecture, sanitized code, and trade-offs live inside `/work/[slug]`.
  - **Perceived Performance & Edge States:** Fixed-height Skeleton loaders (`loading.tsx`) instead of spinners; actionable Empty States and Error Recovery UI on all forms/async states.
- **Mandatory Human Psychology Triggers:**
  - **Aesthetic-Usability & Halo Effect:** Crisp 8pt spacing, zero layout shift, and calm typography signal clean backend engineering.
  - **Pratfall Effect:** Every flagship case study MUST include an honest "What Broke & How I Hardened It" engineering trade-off block.
  - **Self-Selection Bias:** `/contact` Dual-Intent tabs (`Hire for a Role` vs `Start a Client Project`) tailor fields to recruiters vs clients.
  - **Risk Reversal:** 3-step `DeliveryProcessStrip` (`Scope -> Weekly Previews -> Launch`) + explicit `Replies within 24 hours` promise.
- **All-Device Responsiveness (ZERO Horizontal Overflow):**
  - Must look balanced and effortless at `375px`, `430px`, `768px`, `1024px`, and `1440px+`.
  - Prevent overflow structurally using `min-w-0`, `flex-wrap`, and `overflow-x-auto` on code snippets/heatmaps.
  - **Thumb-Zone Mobile Layout (`< 768px`):**
    - Header: Left `HC /`, right compact `Contact` pill + `Menu` button; slide-over drawer with `48px` nav links and bottom-pinned `View Resume` + `Copy Email`.
    - Hero: Headline, value prop, and BOTH primary CTAs (`min-h-12`) MUST appear ABOVE the portrait; keep portrait compact (`max-h-72 object-cover object-top`).
    - Project Cards: Full-width `Read Case Study` primary CTA (`w-full min-h-12`), followed by `grid-cols-2 gap-3` for `Live Demo` & `Source`.
    - Sage Contact Banner: Full-width `Open Contact Form`, followed by compact `grid-cols-2 gap-2.5` secondary buttons.
- **WCAG 2.1 AA Accessibility (100/100 Target):**
  - Minimum `4.5:1` contrast for normal text & monospace labels, `3:1` for large headings & UI borders in both Light and Dark modes.
  - Visible-on-focus "Skip to main content" link (`href="#main-content"`).
  - Explicit `aria-label` or `sr-only` text on every icon-only control; `<label htmlFor="...">` bound to every input/textarea.
  - Keyboard focus ring: `focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2`.

---

## 4. Feature-Based Modular Architecture & Strict SSR/Client Boundaries
- **Directory Contract:**
  - `src/app/` — Thin App Router routes, metadata, JSON-LD, `sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, `opengraph-image.tsx`, and API routes. Zero heavy UI logic.
  - `src/components/ui/` — `shadcn/ui` primitives (`new-york`, React 19 native `ref`).
  - `src/components/{layout,shared}/{server,client}/` — Global shell and shared UI strictly split by boundary.
  - `src/features/<domain>/{components/{server,client},data,services,schemas,types}/` — Self-contained domains (`portfolio`, `projects`, `contact`).
  - `src/constants/` — `site.ts` (Single Source of Truth for domain, email, socials, resume URL), `routes.ts`, `navigation.ts` (`as const`).
- **SERVER FOLDER RULE (`**/server/*.tsx`):** 100% pure React Server Components. NEVER place `'use client'`, React state/effect hooks, or browser globals (`window`, `document`, `navigator`) inside any `server/` folder.
- **CLIENT FOLDER RULE (`**/client/*.tsx`):** MUST begin with `'use client'` and remain minimal interactive leaves (toggles, modals, drawer, forms, clipboard copy). NEVER wrap entire static sections in `'use client'`.
- **Future-Proof Phase-2 Adapter Rule:** UI components MUST NEVER import raw arrays from `data/*.data.ts`. Always call async service functions from `services/*.service.ts` (`getFeaturedProjects`, `getProjectBySlug`, `getPortfolioProfile`) so swapping to Express + PostgreSQL/MongoDB + `revalidateTag(tag, 'max')` in Phase 2 requires zero UI refactoring.

---

## 5. PageSpeed 100/100, Caching, Smoothness & Zero Layout Shift (CLS = 0.00)
Target metrics on mobile emulation (`pagespeed.web.dev`): **LCP < 1.2s**, **INP < 100ms**, **CLS = 0.00**, **TBT < 50ms**, **Lighthouse 100/100 in all 4 categories**.
- **`next.config.ts`:**
  - Enable `reactCompiler: true` and `cacheComponents: true`.
  - Configure `images: { formats: ['image/avif', 'image/webp'] }`.
  - Configure `experimental: { optimizePackageImports: ['lucide-react'] }`.
  - Set Security Headers on `/(.*)`:
    - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
    - `X-Content-Type-Options: nosniff`
    - `X-Frame-Options: SAMEORIGIN` (protects against external clickjacking while permitting same-origin PDF preview inside `ResumePreviewModal`)
    - `Content-Security-Policy: frame-ancestors 'self'`
    - `Referrer-Policy: strict-origin-when-cross-origin`
    - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- **Next.js 16 Caching Rules (`cacheComponents: true`):**
  - Mark cacheable async service/fetch functions with `"use cache"`, `cacheLife('hours')` or `cacheLife('days')`, and `cacheTag('projects' | 'profile' | 'github')`.
  - Wrap any uncached dynamic/external async UI (e.g., `GitHubProofCard`) inside `<Suspense fallback={<FixedHeightSkeleton />}>` so static shells stream immediately without build errors.
  - NEVER use legacy `export const revalidate` or `export const dynamic` on pages/layouts while `cacheComponents: true` is active.
- **Zero Layout Shift (CLS = 0.00):**
  - Load `Plus Jakarta Sans`, `Inter`, and `JetBrains Mono` ONLY via `next/font/google` with `display: 'swap'` mapped into `@theme inline`. Zero external `<link>` font sheets.
  - Hero portrait (`next/image`): use `fill` inside a fixed `aspect-[4/5]` box, `preload`, `fetchPriority="high"`, and exact `sizes="(max-width: 768px) 100vw, 420px"`. NEVER lazy-load above-the-fold images.
  - Every image, preview window, modal, and skeleton loader MUST reserve exact dimensions (`aspect-*` or explicit `min-h-*`) to prevent vertical jumps during hydration.
- **60fps UI Smoothness & Bottleneck Prevention:**
  - Animate ONLY GPU-composited properties (`transform`, `opacity`). NEVER animate `width`, `height`, `top`, `left`, `margin`, or `padding`.
  - Wrap non-urgent interactive state switches (tabs, previews) in React 19 `useTransition` to keep INP `< 100ms`.
  - Apply CSS `content-visibility: auto` and `contain-intrinsic-size` to below-the-fold sections.
  - Lazy-load non-critical client modals (`ResumePreviewModal`) via `next/dynamic` where helpful.
  - Load any future third-party script ONLY via `next/script` (`strategy="lazyOnload"` or `"afterInteractive"`).

---

## 6. Security Standards
- **Zero Secret Leakage:** NEVER expose API keys, private tokens, or internal config via `NEXT_PUBLIC_*` or client components.
- **Contact API Hardening (`/api/contact`):** Validate strictly with Zod v4 `z.strictObject()`, reject non-empty hidden `website` honeypot silently (`200 OK` fake success), strip HTML/script tags from inputs, enforce IP rate limiting (max 5 req / 15 min), and never leak stack traces in JSON errors.
- **XSS & Link Safety:** NEVER use `dangerouslySetInnerHTML` anywhere except XSS-escaped JSON-LD (`JSON.stringify(data).replace(/</g, '\\u003c')`). Every external `target="_blank"` link MUST include `rel="noopener noreferrer"`.
- **Credential Safety:** NEVER hardcode or expose personal email/passwords for Flexura or any project demo.

---

## 7. 100% Technical SEO, Semantic HTML5, GEO, Agentic Browsing & Keyword Architecture
- **Indexing Governance:**
  - Indexable (`index: true, follow: true`, in sitemap): `/`, `/work/[slug]`, `/contact`.
  - Non-indexable (`index: false, follow: false`, blocked in `robots.ts`, excluded from sitemap): `/admin/*`, `/api/*`, `/dashboard/*`.
- **Strict Semantic HTML5 (ZERO Duplicate Landmarks):**
  - Render `<main id="main-content">` strictly ONCE inside `src/app/(public)/layout.tsx` (NEVER in root `app/layout.tsx`, so future `(admin)` routes never duplicate `<main>`).
  - Render `<h1>` strictly ONCE per page for the primary headline. NEVER wrap navbar logo (`HC /`) in `<h1>`. Enforce sequential headings (`h1 -> h2 -> h3`).
  - Distinguish multiple `<nav>` landmarks with unique `aria-label` (`Primary Navigation`, `Footer Navigation`, `Breadcrumb`).
  - Use `<article>` for project cards & case studies; `<section>` ONLY when paired with a heading (`<h2>`–`<h6>`); `<dl>/<dt>/<dd>` for key-value specs (`SpecStrip`, `Core Stack`, case study metadata); `<figure>/<figcaption>` for portraits & diagrams; `<time dateTime="YYYY-MM-DD">` for timeline dates; `<address>` for contact details.
  - Use crawlable `<Link href="...">` with descriptive anchor text for every indexable route—NEVER `onClick={() => router.push(...)}` on `<div>`/`<button>`.
- **Next.js 16 Metadata, OG & XSS-Safe JSON-LD:**
  - Configure `metadataBase: new URL(SITE_CONFIG.url)`, `title: { default, template: '%s | Hridoy Chowdhury' }`, 140–160 char descriptions, relative `alternates.canonical`, `verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }`, and `robots.googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 }`.
  - Provide `opengraph-image.tsx` via `ImageResponse` (`next/og`, `1200x630`, awaiting `params`).
  - Return real HTTP `404` via `notFound()` for unknown slugs (zero soft-404s).
  - Inject Schema.org JSON-LD: `Person` + `WebSite` on Home, `BreadcrumbList` + `SoftwareApplication`/`CreativeWork` on `/work/[slug]`, `ContactPage` on `/contact`.
- **Agentic Browsing & Google Search Console Files:**
  - `src/app/sitemap.ts`: Dynamic canonical URLs from `SITE_CONFIG.url` + `getAllProjectSlugs()` with ISO `lastModified`, `changeFrequency`, and `priority`.
  - `src/app/robots.ts`: Explicitly allow `Googlebot`, `Bingbot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`, `GPTBot` on `/`; disallow `/admin/` and `/api/`; declare `sitemap` and `host`.
  - `src/app/llms.txt/route.ts`: Serve `Content-Type: text/plain; charset=utf-8` concise Markdown summary for AI agents (identity, core stack, direct URLs & 1-line engineering summaries of KineFelen, PrepareJob, Flexura, availability, `/contact`).
  - **GEO Direct-Answer Blocks:** Beneath key `<h2>` headings in `/work/[slug]`, lead with a crisp 40–60 word factual summary before detailed bullets.
- **Entity Disambiguation & High-Intent Keyword Map:**
  - Another prominent SEO consultant shares the name "Hridoy Chowdhury" (`hridoychowdhury.com`). ALWAYS anchor the entity with software engineering qualifiers: **"Hridoy Chowdhury — Full-Stack TypeScript & Next.js Software Engineer (Chattogram, Bangladesh)"**.
  - `Person` JSON-LD MUST include `@id: "${SITE_CONFIG.url}/#person"`, `alternateName: ["hridoy-web", "Hridoy Chowdhury Developer"]`, `addressLocality: "Chattogram"`, `addressRegion: "Chittagong Division"` (captures both Chattogram & Chittagong searches cleanly), `knowsAbout`, and verified `sameAs` links (GitHub, LinkedIn, X, Instagram, KineFelen).
  - Natural target keywords (ZERO stuffing):
    - Home (`/`): `Hridoy Chowdhury | Full-Stack Next.js & TypeScript Developer`, `Full-Stack Developer Bangladesh`, `Chattogram (Chittagong)`, `Node.js Express PostgreSQL MongoDB`.
    - `/work/kinefelen`: `Custom Next.js e-commerce developer Bangladesh`, `Zero-Trust COD pricing Express MongoDB`, `Zero-SDK Meta CAPI deduplication`, `512MB RAM Node.js optimization`.
    - `/work/preparejob`: `Full-Stack TypeScript interview platform`, `Next.js Express MongoDB BetterAuth`.
    - `/work/flexura`: `Multi-role RBAC Next.js dashboard`, `Stripe subscription soft-block Express MongoDB`.
    - `/contact`: `Hire Full-Stack Next.js Developer Bangladesh`, `Remote TypeScript Engineer for Hire`.
  - **Phase-2 Reserved Keywords (DO NOT USE UNTIL SHIPPED):** `AI Engineer`, `LangChain`, `LangGraph`, `RAG`, `pgvector`, `Docker`, `AWS`, `NestJS`, `Drizzle ORM`.

---

## 8. Content Integrity & Code Hygiene
- **Projects:** Showcase ONLY the 3 verified flagship projects (`kinefelen`, `preparejob`, `flexura`).
- **Honest Stack & Timeline:** Display ONLY the 4 production-ready categories (`INTERFACE`, `SERVER & API`, `DATABASE`, `AUTH, PAYMENTS & WORKFLOW`). NEVER list unshipped roadmap tech in Core Stack. NEVER show Rise Together as an active role.
- **Comments:** ZERO Bengali comments, ZERO emojis, ZERO decorative dividers (`// -----`). Write ONLY ultra-short English comments (3–6 words max) where complex logic genuinely needs context.

---

## 9. MANDATORY 15-POINT POST-TASK VERIFICATION GATE (RUN AFTER EVERY TASK)

Before concluding ANY task or reporting completion, you MUST strictly audit your own changes against all 15 checkpoints below and fix every violation found:

1. **Bug Check:** Inspect all state transitions, edge cases, null/undefined paths, empty/error states, hydration parity, and internal/external links for zero functional bugs.
2. **Error Check:** Run `pnpm tsc --noEmit` and `pnpm build` (plus ESLint). Confirm ZERO TypeScript, build, lint, or browser console errors/warnings.
3. **Latest Tailwind v4 Classes Check:** Scan every edited file to ensure ZERO legacy Tailwind v3 classes (`bg-opacity-*`, `shadow-sm`/`rounded-sm` v3 misuse, `outline-none`, `w-* h-*` instead of `size-*`, `space-y-*`/`space-x-*`, `flex-shrink-0`, `bg-[var(--*)]`, `tailwind.config.*`).
4. **Future-Proofing Check:** Confirm clean Feature-Based Modular separation, `services/*.service.ts` Phase-2 adapter abstraction, Single Source of Truth (`site.ts`), and zero deprecated APIs that could break on upgrades.
5. **All-Device UI/UX & Responsiveness Check:** Verify intuitive UX, thumb-zone CTA placement, `min-h-11 min-w-11` (`44x44px`) touch targets, and ZERO horizontal overflow across `375px`, `430px`, `768px`, `1024px`, and `1440px+`.
6. **Security Check:** Verify strict Zod v4 validation, honeypot, rate limiting, HTML sanitization, XSS-safe JSON-LD (`\u003c` escape), `rel="noopener noreferrer"`, security headers (`SAMEORIGIN`), zero leaked secrets, and zero personal demo credentials.
7. **Performance Check:** Confirm `reactCompiler: true`, AVIF/WebP images, `optimizePackageImports`, minimal client JS bundle, LCP `< 1.2s`, INP `< 100ms`, TBT `< 50ms`, and zero unneeded re-renders.
8. **100% SEO, Indexing & Agentic Browsing Check:** Verify unique `<title>` (50–60 chars), meta description (140–160 chars), self-referencing canonical, single `<h1>`, single `<main>`, valid semantic HTML5, Entity Disambiguation, high-intent natural keywords (zero stuffing), plus updated `sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, and `opengraph-image.tsx`.
9. **Server vs Client Boundary Check:** Confirm ZERO `'use client'` or React hooks inside any `**/server/*` file, and 100% `'use client'` minimal interactive leaves inside `**/client/*`.
10. **Latest API / Method Check (Zero Legacy Code):** Confirm ZERO legacy React/Next/Zod/Motion APIs (`React.forwardRef`, `framer-motion`, `<Image priority>`, sync `params`, `z.object().strict()`, `z.string().email()`, TypeScript `enum`, `any`).
11. **Color Consistency Check:** Confirm ZERO raw hex codes or unmapped Tailwind palette colors outside `src/app/globals.css`, strict 60-30-10 Sage/Paper/Ink ratio, dark ink on Sage Green, and WCAG 2.1 AA contrast (`4.5:1` text, `3:1` borders) in both Light and Dark modes.
12. **UI/UX Patterns & Human Psychology Check:** Verify Z/F-Pattern hierarchy, Hick's Law, Fitts's Law, Progressive Disclosure, Pratfall Effect, Risk Reversal, Self-Selection Bias, and zero AI-slop copy/clichés.
13. **Caching Check:** Verify Next.js 16 `cacheComponents: true` compliance (`"use cache"`, `cacheLife`, `cacheTag`), `<Suspense>` wrapping uncached async UI, and zero conflicting legacy `export const revalidate`/`dynamic` directives.
14. **UI Smoothness & Bottleneck Check:** Confirm 60fps GPU-only animations (`transform`, `opacity` via `LazyMotion` + `m` + `<MotionConfig reducedMotion="user">`), `useTransition` for tab switches, `content-visibility: auto` on offscreen sections, and zero main-thread blocking bottlenecks.
15. **Zero UI Shift (`CLS = 0.00`) Check:** Confirm fixed `aspect-*` containers, explicit image `sizes`/dimensions, `next/font` `display: 'swap'`, fixed-height Skeleton loaders, and zero visual jumps during hydration or interaction.

*(Benchmark Lighthouse ONLY against production `pnpm build && pnpm start` or live HTTPS on `pagespeed.web.dev` — NEVER on `pnpm dev`.)*

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
