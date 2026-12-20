import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  index: string;
  label: string;
  title: string;
  titleId?: string;
  description?: string;
  as?: "h1" | "h2";
  className?: string;
};

export function SectionHeader({
  index,
  label,
  title,
  titleId,
  description,
  as: Heading = "h2",
  className,
}: SectionHeaderProps) {
  return (
    <header data-slot="section-header" className={cn("flex flex-col gap-3", className)}>
      <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
        <span>{`${index} // ${label}`}</span>
      </p>
      <Heading
        id={titleId}
        className="text-3xl font-bold tracking-tight text-balance text-foreground md:text-4xl"
      >
        {title}
      </Heading>
      {description ? (
        <p className="max-w-2xl text-base text-pretty text-muted-foreground">{description}</p>
      ) : null}
    </header>
  );
}
