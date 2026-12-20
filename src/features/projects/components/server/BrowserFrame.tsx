import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  address: string;
  label: string;
  children: React.ReactNode;
  className?: string;
};

export function BrowserFrame({ address, label, children, className }: BrowserFrameProps) {
  return (
    <figure
      data-slot="browser-frame"
      aria-label={label}
      className={cn(
        "flex min-h-65 w-full min-w-0 flex-col overflow-hidden rounded-xl border border-border-strong bg-surface",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border px-3 py-2.5">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full border border-border-strong" />
          <span className="size-2 rounded-full border border-border-strong" />
          <span className="size-2 rounded-full border border-border-strong" />
        </span>
        <span className="min-w-0 truncate rounded-full border border-border px-3 py-0.5 font-mono text-xs text-muted-foreground">
          {address}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">{children}</div>
    </figure>
  );
}
