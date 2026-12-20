import { BrowserFrame } from "@/features/projects/components/server/BrowserFrame";

const PRICING_ROWS = [
  { key: "Dhaka, 1 unit", value: "70 BDT" },
  { key: "Outside Dhaka, 1 unit", value: "130 BDT" },
  { key: "Each extra unit", value: "+20 BDT" },
] as const;

export function KineFelenPreview() {
  return (
    <BrowserFrame address="kinefelen.com/checkout" label="KineFelen order pipeline preview">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Zero-Trust Server Pricing
        </p>
        <dl className="flex flex-col divide-y divide-border rounded-lg border border-border">
          {PRICING_ROWS.map((row) => (
            <div key={row.key} className="flex items-center justify-between gap-3 px-3 py-2">
              <dt className="min-w-0 text-sm text-muted-foreground">{row.key}</dt>
              <dd className="shrink-0 font-mono text-sm text-foreground">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="flex flex-wrap gap-2">
        <li className="rounded-full border border-border-strong px-3 py-1 font-mono text-xs text-foreground">
          RTO Risk Screening
        </li>
        <li className="rounded-full border border-border-strong px-3 py-1 font-mono text-xs text-foreground">
          Atomic Stock Lock
        </li>
      </ul>
      <p className="mt-auto inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-border-strong px-3 py-1 font-mono text-xs text-foreground">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-status-live" />
        <span className="min-w-0 truncate">Meta CAPI · 200 OK</span>
      </p>
    </BrowserFrame>
  );
}
