"use client";

import { toast } from "sonner";

import type { CodeSnippet } from "@/features/projects/types/projects.types";

export function SanitizedCodeCard({ snippet }: { snippet: CodeSnippet }) {
  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(snippet.code);
      toast.success("Code copied");
    } catch {
      toast.error("Copy failed. Select the code manually.");
    }
  }

  return (
    <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-border-strong bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2">
        <span className="min-w-0 truncate font-mono text-xs text-foreground">{snippet.filename}</span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${snippet.filename} code`}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-border-strong px-4 font-mono text-xs text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          Copy
        </button>
      </div>
      <pre
        tabIndex={0}
        aria-label={`${snippet.filename} source`}
        className="max-w-full overflow-x-auto p-4 font-mono text-xs/6 text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-inset"
      >
        <code>{snippet.code}</code>
      </pre>
      <figcaption className="border-t border-border px-4 py-3 text-sm text-pretty text-muted-foreground">
        {snippet.caption}
      </figcaption>
    </figure>
  );
}