import { ArrowUpRight } from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { getGitHubProof } from "@/features/portfolio/services/portfolio.service";

export function GitHubProofSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading GitHub profile summary"
      className="flex min-h-36 min-w-0 flex-col justify-between gap-4 rounded-xl border border-border-strong bg-surface p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-28" />
      </div>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
      <Skeleton className="h-11 w-44 rounded-full" />
      <span className="sr-only">Loading GitHub profile summary</span>
    </div>
  );
}

export async function GitHubProofCard() {
  const proof = await getGitHubProof();

  return (
    <aside
      aria-label="GitHub engineering activity"
      className="flex min-h-36 min-w-0 flex-col justify-between gap-4 rounded-xl border border-border-strong bg-surface p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            aria-hidden="true"
            className={
              proof.isLive
                ? "size-2 shrink-0 rounded-full bg-status-live"
                : "size-2 shrink-0 rounded-full bg-muted-foreground"
            }
          />
          <span className="font-mono text-sm font-semibold tracking-tight text-foreground">
            {proof.handle}
          </span>
        </div>
        <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          {proof.publicRepos !== null ? `${proof.publicRepos} Public Repos` : proof.statusLabel}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
        {proof.activitySummary}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <a
          href={proof.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 min-w-11 items-center gap-1.5 rounded-full border border-border-strong bg-background px-4 font-mono text-xs font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          <span>View GitHub Profile</span>
          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
        <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
          {proof.isLive ? "200 OK · GitHub API" : "Verified Profile"}
        </span>
      </div>
    </aside>
  );
}
