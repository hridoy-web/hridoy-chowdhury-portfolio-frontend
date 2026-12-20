import Link from "next/link";

import { StatusBadge } from "@/components/shared/server/StatusBadge";
import { ROUTES } from "@/constants/routes";
import type { ProjectCaseStudy } from "@/features/projects/types/projects.types";
import { cn } from "@/lib/utils";

const LINK_BASE =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-border-strong px-5 text-sm font-medium transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";

const SECONDARY_LINK =
  "bg-transparent text-foreground hover:border-foreground/80 hover:bg-surface";

export function CaseStudyHero({ project }: { project: ProjectCaseStudy }) {
  const isPrivate = project.repoVisibility === "private";
  const meta = [
    { key: "Role", value: project.role },
    { key: "Timeline", value: project.timeline },
    { key: "Stack", value: project.cardTechStack.join(", ") },
    { key: "Access", value: isPrivate ? "Private commercial repository" : "Public repositories" },
  ] as const;

  return (
    <header className="flex flex-col gap-6 pt-6 pb-10 md:pt-10 md:pb-14">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
          <li>
            <Link href={ROUTES.home} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/#projects" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              Work
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-foreground">
            {project.title}
          </li>
        </ol>
      </nav>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <p aria-hidden="true" className="font-mono text-5xl font-bold text-transparent [-webkit-text-stroke:1.5px_var(--border-strong)]">
          {project.index}
        </p>
        <StatusBadge live>{project.statusBadge}</StatusBadge>
      </div>

      <h1 className="text-4xl font-bold tracking-tight text-balance text-foreground md:text-6xl">
        {project.title}
      </h1>
      <p className="max-w-prose text-lg leading-relaxed text-pretty text-foreground">
        {project.oneLineImpact}
      </p>

      <dl className="grid grid-cols-1 gap-px border border-border-strong bg-border-strong sm:grid-cols-2 lg:grid-cols-4">
        {meta.map((item) => (
          <div key={item.key} className="flex min-w-0 flex-col gap-1.5 bg-surface p-4">
            <dt className="font-mono text-xs text-muted-foreground uppercase">{item.key}</dt>
            <dd className="text-sm leading-relaxed text-pretty wrap-break-word text-foreground">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(LINK_BASE, "min-h-12 w-full bg-accent text-accent-foreground sm:w-auto")}
        >
          Live Demo
          <span className="sr-only"> (opens in new tab)</span>
        </a>
        {isPrivate ? null : (
          <div className="grid grid-cols-2 gap-3 sm:contents">
            {project.frontendRepoUrl ? (
              <a
                href={project.frontendRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(LINK_BASE, SECONDARY_LINK)}
              >
                Frontend Repo
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : null}
            {project.backendRepoUrl ? (
              <a
                href={project.backendRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(LINK_BASE, SECONDARY_LINK)}
              >
                Backend Repo
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : null}
          </div>
        )}
      </div>

      {isPrivate ? (
        <aside
          aria-label="Repository access note"
          className="flex max-w-3xl flex-col gap-3 rounded-xl border border-border-strong bg-surface p-5"
        >
          <p className="font-mono text-xs text-muted-foreground uppercase">Private Repo</p>
          <p className="max-w-prose text-sm leading-relaxed text-pretty text-foreground">
            {project.privateRepoNote ??
              "Commercial codebase, kept private. The architecture breakdown below documents how the core flow works."}
          </p>
          <a
            href="#architecture"
            className={cn(
              LINK_BASE,
              "w-fit bg-background text-foreground hover:border-foreground/80 hover:bg-surface",
            )}
          >
            Jump to Architecture
          </a>
        </aside>
      ) : null}
    </header>
  );
}