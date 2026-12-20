import { Skeleton } from "@/components/ui/skeleton";

export default function CaseStudyLoading() {
  return (
    <div
      role="status"
      aria-label="Loading case study"
      className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 pb-16 md:px-8"
    >
      <div className="flex flex-col gap-6 pt-6 md:pt-10">
        <Skeleton className="h-11 w-56" />
        <Skeleton className="h-14 w-40" />
        <Skeleton className="h-14 w-3/4 md:h-16" />
        <Skeleton className="h-14 w-full max-w-3xl" />
        <Skeleton className="h-64 w-full sm:h-32 lg:h-20" />
        <Skeleton className="h-12 w-full sm:w-40" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col gap-4 lg:col-span-7">
          <Skeleton className="h-9 w-2/3" />
          <Skeleton className="h-32 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
        <Skeleton className="h-65 w-full lg:col-span-5" />
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Skeleton className="h-96 w-full" />
        <Skeleton className="h-96 w-full" />
      </div>
      <Skeleton className="h-72 w-full" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
