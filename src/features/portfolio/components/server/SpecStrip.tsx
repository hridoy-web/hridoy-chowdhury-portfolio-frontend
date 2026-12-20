import { getSpecStrip } from "@/features/portfolio/services/portfolio.service";

export async function SpecStrip() {
  const specs = await getSpecStrip();

  return (
    <section aria-label="Profile summary" className="mx-auto w-full max-w-6xl px-4 pb-10 md:px-8 md:pb-16">
      <dl className="grid grid-cols-2 gap-px border border-border-strong bg-border-strong lg:grid-cols-4">
        {specs.map((spec) => (
          <div key={spec.key} className="flex min-w-0 flex-col gap-2 bg-surface p-4 md:p-5">
            <dt className="font-mono text-xs tracking-widest text-muted-foreground">{spec.key}</dt>
            <dd className="text-sm font-medium text-pretty wrap-break-word text-foreground md:text-base">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
