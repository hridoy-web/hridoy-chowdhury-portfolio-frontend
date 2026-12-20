import {
  getDeliveryProcess,
  getPortfolioProfile,
} from "@/features/portfolio/services/portfolio.service";

export async function DeliveryProcessStrip() {
  const [steps, profile] = await Promise.all([
    getDeliveryProcess(),
    getPortfolioProfile(),
  ]);

  return (
    <section
      aria-labelledby="delivery-process-heading"
      className="section-defer mx-auto w-full max-w-6xl px-4 pb-16 md:px-8 md:pb-24"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2
          id="delivery-process-heading"
          className="font-mono text-xs tracking-widest text-muted-foreground uppercase"
        >
          Client Delivery Process
        </h2>
        <p className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-status-live" />
          <span>{profile.replyPromise}</span>
        </p>
      </div>

      <ol className="grid min-w-0 grid-cols-1 overflow-hidden rounded-xl border border-border-strong bg-surface md:grid-cols-3">
        {steps.map((step) => (
          <li
            key={step.index}
            className="flex min-w-0 flex-col gap-3 border-t border-border p-6 first:border-t-0 md:border-t-0 md:border-l md:first:border-l-0 md:p-7"
          >
            <span
              aria-hidden="true"
              className="font-mono text-xs font-semibold tracking-widest text-muted-foreground"
            >
              {step.index}
            </span>
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              <span className="sr-only">{`Step ${step.index}: `}</span>
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-pretty text-muted-foreground">
              {step.detail}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
