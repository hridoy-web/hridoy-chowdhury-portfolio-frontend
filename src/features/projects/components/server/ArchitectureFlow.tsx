import type { ProjectCaseStudy } from "@/features/projects/types/projects.types";

export function ArchitectureFlow({ project }: { project: ProjectCaseStudy }) {
  const nodes = project.architecturePipeline;

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="flex scroll-mt-24 flex-col gap-8"
    >
      <h2 id="architecture-heading" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        System Architecture
      </h2>
      <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        <ol aria-label="Request flow layers" className="flex min-w-0 flex-col">
          {nodes.map((node, i) => (
            <li key={node} className="flex min-w-0 flex-col items-stretch">
              <div className="flex min-w-0 items-center gap-3 rounded-xl border border-border-strong bg-surface px-4 py-3">
                <span className="font-mono text-xs text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 font-mono text-sm text-pretty wrap-break-word text-foreground">
                  {node}
                </span>
              </div>
              {i < nodes.length - 1 ? (
                <span aria-hidden="true" className="ml-6 h-5 w-px bg-border-strong" />
              ) : null}
            </li>
          ))}
        </ol>
        <ol className="flex min-w-0 flex-col gap-4">
          {project.architectureHighlights.map((item, i) => (
            <li key={item} className="flex min-w-0 gap-4 border-t border-border pt-4">
              <span aria-hidden="true" className="shrink-0 font-mono text-sm text-muted-foreground">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="min-w-0 max-w-prose text-sm leading-relaxed text-pretty text-foreground">
                {item}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}