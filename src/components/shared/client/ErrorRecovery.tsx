"use client";

import { cn } from "@/lib/utils";

type ErrorRecoveryProps = {
  onRetry: () => void;
  title?: string;
  description?: string;
  className?: string;
};

export function ErrorRecovery({
  onRetry,
  title = "Something went wrong",
  description = "The request could not be completed. Please try again.",
  className,
}: ErrorRecoveryProps) {
  return (
    <div
      role="alert"
      data-slot="error-recovery"
      className={cn(
        "flex min-h-48 flex-col items-start justify-center gap-4 rounded-lg border border-border-strong bg-surface p-6",
        className,
      )}
    >
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="max-w-md text-muted-foreground">{description}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
      >
        Try again
      </button>
    </div>
  );
}
