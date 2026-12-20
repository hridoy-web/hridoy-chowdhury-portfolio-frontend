import Link from "next/link";

import { MobileNavDrawer } from "@/components/layout/client/MobileNavDrawer";
import { ResumeTriggerButton } from "@/components/layout/client/ResumeTriggerButton";
import { ThemeToggle } from "@/components/layout/client/ThemeToggle";
import { PRIMARY_NAV } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import { getResumeAvailability } from "@/features/portfolio/services/portfolio.service";

export async function SiteHeader() {
  const resumeAvailable = await getResumeAvailability();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-xs">
      <div className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 md:px-8">
        <Link
          href={ROUTES.home}
          aria-label="Hridoy Chowdhury, home"
          className="inline-flex min-h-11 min-w-11 items-center font-mono text-base font-bold tracking-tight text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          <span>HC</span>
          <span aria-hidden="true" className="ml-1 text-muted-foreground">
            /
          </span>
        </Link>

        <nav aria-label="Primary Navigation" className="hidden md:block">
          <ul className="flex items-center gap-2">
            {PRIMARY_NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-4 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ResumeTriggerButton resumeAvailable={resumeAvailable} />
          <ThemeToggle />
        </div>

        <MobileNavDrawer resumeAvailable={resumeAvailable} />
      </div>
    </header>
  );
}
