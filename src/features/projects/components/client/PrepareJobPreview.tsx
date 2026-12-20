"use client";

import { useState, useTransition } from "react";

import { BrowserFrame } from "@/features/projects/components/server/BrowserFrame";
import { cn } from "@/lib/utils";

const VIEWS = {
  beginner: {
    label: "Beginner",
    answer:
      "Next.js App Router maps folders to routes. Server Components render on the server by default, so less JavaScript reaches the browser.",
  },
  depth: {
    label: "In-Depth",
    answer:
      "Layouts persist across navigations, Suspense streams the shell first, and Client Components hydrate only where interactivity is needed.",
  },
} as const;

type ViewKey = keyof typeof VIEWS;
const VIEW_KEYS = Object.keys(VIEWS) as ViewKey[];

export function PrepareJobPreview() {
  const [view, setView] = useState<ViewKey>("beginner");
  const [isPending, startTransition] = useTransition();

  return (
    <BrowserFrame address="preparejob.vercel.app/questions" label="PrepareJob answer preview">
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 truncate font-mono text-xs text-muted-foreground">
          15+ stacks · Next.js App Router
        </p>
        <span className="shrink-0 rounded-full border border-border-strong px-3 py-1 font-mono text-xs text-foreground">
          Bookmarked
        </span>
      </div>
      <div role="tablist" aria-label="Answer depth" className="grid grid-cols-2 gap-2">
        {VIEW_KEYS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            id={`preparejob-tab-${key}`}
            aria-selected={view === key}
            aria-controls="preparejob-panel"
            onClick={() => startTransition(() => setView(key))}
            className={cn(
              "min-h-11 rounded-full border border-border-strong px-3 font-mono text-xs outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2",
              view === key
                ? "bg-accent text-accent-foreground"
                : "bg-surface text-foreground",
            )}
          >
            {VIEWS[key].label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="preparejob-panel"
        aria-labelledby={`preparejob-tab-${view}`}
        aria-live="polite"
        className={cn(
          "min-h-28 rounded-lg border border-border p-3 text-sm text-foreground transition-opacity",
          isPending && "opacity-70",
        )}
      >
        <p className="font-mono text-xs text-muted-foreground">Q: How does routing work?</p>
        <p className="mt-2 text-pretty">{VIEWS[view].answer}</p>
      </div>
    </BrowserFrame>
  );
}
