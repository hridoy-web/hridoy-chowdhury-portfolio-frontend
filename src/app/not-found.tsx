import Link from "next/link";

import { SectionHeader } from "@/components/shared/server/SectionHeader";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-8 px-6 py-16"
    >
      <SectionHeader
        as="h1"
        index="404"
        label="NOT FOUND"
        title="This page does not exist"
        description="The link may be outdated or the address mistyped. Head back to the homepage to continue."
      />
      <div>
        <Link
          href={ROUTES.home}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
