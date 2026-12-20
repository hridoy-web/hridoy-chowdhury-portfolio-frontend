import { SectionHeader } from "@/components/shared/server/SectionHeader";
import { getCoreStack } from "@/features/portfolio/services/portfolio.service";

export async function StackSection() {
  const categories = await getCoreStack();

  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="section-defer mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-12 md:px-8 md:py-20"
    >
      <SectionHeader
        index="02"
        label="STACK"
        title="Core Engineering Stack"
        titleId="stack-heading"
        className="pb-8"
      />
      <dl className="border-y border-border">
        {categories.map((category) => (
          <div
            key={category.name}
            className="grid min-w-0 grid-cols-1 gap-4 border-t border-border py-6 first:border-t-0 md:grid-cols-12 md:items-baseline md:gap-8 md:py-7"
          >
            <dt className="min-w-0 font-mono text-xs tracking-widest text-muted-foreground uppercase md:col-span-4">
              {category.name}
            </dt>
            <dd className="min-w-0 md:col-span-8">
              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-xs text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
