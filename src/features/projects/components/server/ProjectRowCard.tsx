import Link from "next/link";

import { StatusBadge } from "@/components/shared/server/StatusBadge";
import { FlexuraPreview } from "@/features/projects/components/client/FlexuraPreview";
import { PrepareJobPreview } from "@/features/projects/components/client/PrepareJobPreview";
import { KineFelenPreview } from "@/features/projects/components/server/KineFelenPreview";
import type { ProjectCaseStudy } from "@/features/projects/types/projects.types";
import { cn } from "@/lib/utils";

const BUTTON_BASE =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-border-strong px-5 text-sm font-medium outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";

function ProjectPreview({ slug }: { slug: string }) {
  switch (slug) {
    case "kinefelen":
      return <KineFelenPreview />;
    case "preparejob":
      return <PrepareJobPreview />;
    case "flexura":
      return <FlexuraPreview />;
    default:
      return null;
  }
}

function getSourceUrl(project: ProjectCaseStudy) {
  return project.frontendRepoUrl ?? project.backendRepoUrl;
}

export function ProjectRowCard({ project }: { project: ProjectCaseStudy }) {
  const sourceUrl = getSourceUrl(project);
  const details = [
    { key: "Problem", value: project.problem },
    { key: "Key Decision", value: project.keyDecision },
    { key: "Outcome", value: project.outcome },
  ] as const;

  return (
    <article
      aria-labelledby={`project-${project.slug}-title`}
      className="grid min-w-0 grid-cols-1 gap-8 border-t border-border py-10 lg:grid-cols-12 lg:gap-12 lg:py-14"
    >
      <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
        <header className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <span aria-hidden="true" className="font-mono text-4xl font-bold text-muted-foreground">
            {project.index}
          </span>
          <h3
            id={`project-${project.slug}-title`}
            className="min-w-0 text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            {project.title}
          </h3>
          <StatusBadge live>{project.statusBadge}</StatusBadge>
        </header>

        <p className="max-w-2xl text-base text-pretty text-foreground">{project.oneLineImpact}</p>

        <ol
          aria-label="Architecture pipeline"
          className="flex min-w-0 flex-wrap items-center gap-1.5"
        >
          {project.architecturePipeline.map((step, i) => (
            <li key={step} className="flex items-center gap-1.5">
              <span className="rounded-full border border-border-strong px-2.5 py-1 font-mono text-xs text-foreground">
                {step}
              </span>
              {i < project.architecturePipeline.length - 1 ? (
                <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
                  {"->"}
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {details.map((item) => (
            <div key={item.key} className="flex min-w-0 flex-col gap-1.5">
              <dt className="font-mono text-xs text-muted-foreground uppercase">{item.key}</dt>
              <dd className="text-sm text-pretty text-foreground">{item.value}</dd>
            </div>
          ))}
        </dl>

        <ul aria-label="Core tech stack" className="flex flex-wrap gap-2">
          {project.cardTechStack.slice(0, 6).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-border px-3 py-1 font-mono text-xs text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center">
          <Link
            href={`/work/${project.slug}`}
            className={cn(BUTTON_BASE, "min-h-12 w-full bg-accent text-accent-foreground sm:min-h-11 sm:w-auto")}
          >
            Read Case Study
          </Link>
          <div className="grid grid-cols-2 gap-3 sm:contents">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(BUTTON_BASE, "bg-surface text-foreground")}
            >
              Live Demo
              <span className="sr-only"> (opens in new tab)</span>
            </a>
            {project.repoVisibility === "private" || !sourceUrl ? (
              <Link
                href={`/work/${project.slug}#architecture`}
                className={cn(
                  BUTTON_BASE,
                  "bg-surface px-3 text-center font-mono text-xs text-pretty text-foreground",
                )}
              >
                Private Repo · Architecture Inside
              </Link>
            ) : (
              <a
                href={sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(BUTTON_BASE, "bg-surface text-foreground")}
              >
                Source Code
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="min-w-0 lg:col-span-5">
        <ProjectPreview slug={project.slug} />
      </div>
    </article>
  );
}
