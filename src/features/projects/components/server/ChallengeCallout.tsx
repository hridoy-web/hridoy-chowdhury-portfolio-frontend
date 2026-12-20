import type { ProjectCaseStudy } from "@/features/projects/types/projects.types";

function splitItem(item: string) {
  const at = item.indexOf(": ");
  if (at === -1) return { broke: item, fix: null };
  return { broke: item.slice(0, at), fix: item.slice(at + 2) };
}

export function ChallengeCallout({ project }: { project: ProjectCaseStudy }) {
  return (
    <section
      aria-labelledby="challenge-heading"
      className="flex flex-col gap-5 rounded-xl border border-border-strong bg-surface p-6"
    >
      <p className="font-mono text-xs text-muted-foreground uppercase">Engineering trade-offs</p>
      <h2 id="challenge-heading" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {project.challengeTitle}
      </h2>
      <ul className="flex flex-col gap-4">
        {project.challengeBreakdown.map((item) => {
          const { broke, fix } = splitItem(item);
          return (
            <li key={item} className="flex min-w-0 flex-col gap-1 border-t border-border pt-4">
              <p className="max-w-prose text-sm leading-relaxed font-medium text-pretty text-foreground">
                {broke}
              </p>
              {fix ? (
                <p className="max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground">
                  {fix}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}