import { cn } from "@/lib/utils";

type StatusBadgeProps = {
  children: React.ReactNode;
  live?: boolean;
  className?: string;
};

export function StatusBadge({ children, live = false, className }: StatusBadgeProps) {
  return (
    <span
      data-slot="status-badge"
      className={cn(
        "inline-flex min-h-8 items-center gap-2 rounded-full border border-border-strong bg-surface px-3 font-mono text-xs text-foreground",
        className,
      )}
    >
      {live ? (
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-status-live" />
      ) : null}
      {children}
    </span>
  );
}
