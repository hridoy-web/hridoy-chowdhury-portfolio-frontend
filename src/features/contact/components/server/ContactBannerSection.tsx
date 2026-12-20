import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { ResumeTriggerButton } from "@/components/layout/client/ResumeTriggerButton";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { CopyEmailButton } from "@/features/contact/components/client/CopyEmailButton";
import {
  getPortfolioProfile,
  getResumeAvailability,
} from "@/features/portfolio/services/portfolio.service";

const SECONDARY_LINKS = [
  { label: "GitHub", href: SITE_CONFIG.socials.github },
  { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
] as const;

const ON_ACCENT_BUTTON =
  "inline-flex min-h-11 min-w-11 w-full items-center justify-center gap-2 rounded-full border border-accent-foreground/45 bg-transparent px-4 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-foreground/10 sm:w-auto outline-hidden focus-visible:ring-2 focus-visible:ring-accent-foreground focus-visible:ring-offset-2";

export async function ContactBannerSection() {
  const [profile, resumeAvailable] = await Promise.all([
    getPortfolioProfile(),
    getResumeAvailability(),
  ]);

  return (
    <section
      aria-labelledby="contact-banner-heading"
      className="section-defer mx-auto w-full max-w-6xl px-4 pb-16 md:px-8 md:pb-24"
    >
      <div className="flex min-w-0 flex-col gap-8 rounded-2xl border border-border-strong bg-accent p-6 text-accent-foreground sm:p-8 md:p-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex min-h-8 items-center gap-2 rounded-full border border-border-strong bg-surface px-3 font-mono text-xs font-medium text-foreground">
            <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-status-live" />
            <span>04 // 200 OK</span>
          </span>
          <p className="font-mono text-xs font-medium tracking-widest text-accent-foreground uppercase">
            {profile.replyPromise}
          </p>
        </div>

        <div className="flex max-w-3xl flex-col gap-3">
          <h2
            id="contact-banner-heading"
            className="text-3xl font-bold tracking-tight text-balance text-accent-foreground md:text-4xl"
          >
            Hiring a full-stack engineer or scoping a production web system?
          </h2>
          <p className="text-base leading-relaxed text-pretty text-accent-foreground">
            Send a brief on the role or project scope. You will get a direct technical response
            with timeline, feasibility and next steps within 24 hours.
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-accent-foreground/25 pt-6 lg:flex-row lg:items-center lg:justify-between">
          <Link
            href={ROUTES.contact}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-border-strong bg-accent-foreground px-6 text-sm font-semibold text-background transition-opacity hover:opacity-90 sm:w-auto dark:bg-background dark:text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-accent-foreground focus-visible:ring-offset-2"
          >
            Open Contact Form
          </Link>

          <div className="grid min-w-0 grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center">
            <CopyEmailButton variant="on-accent" className="w-full sm:w-auto" />
            {SECONDARY_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.label} profile (opens in a new tab)`}
                className={ON_ACCENT_BUTTON}
              >
                <span>{item.label}</span>
                <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
              </a>
            ))}
            <ResumeTriggerButton
              label="Resume"
              resumeAvailable={resumeAvailable}
              className={ON_ACCENT_BUTTON}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
