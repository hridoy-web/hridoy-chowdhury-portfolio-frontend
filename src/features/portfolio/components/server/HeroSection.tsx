import Image from "next/image";
import Link from "next/link";

import { ResumeTriggerButton } from "@/components/layout/client/ResumeTriggerButton";
import { StatusBadge } from "@/components/shared/server/StatusBadge";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import {
  getPortfolioProfile,
  getPortraitAvailability,
  getResumeAvailability,
} from "@/features/portfolio/services/portfolio.service";

const PORTRAIT_SRC = "/images/portrait.webp";

const socialLinks = [
  { label: "GitHub", href: SITE_CONFIG.socials.github },
  { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
  { label: "X", href: SITE_CONFIG.socials.x },
] as const;

export async function HeroSection() {
  const [profile, resumeAvailable, portraitAvailable] = await Promise.all([
    getPortfolioProfile(),
    getResumeAvailability(),
    getPortraitAvailability(),
  ]);

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto w-full max-w-6xl px-4 py-10 md:px-8 md:py-20"
    >
      <div className="grid min-w-0 gap-10 md:grid-cols-12 md:items-center md:gap-8">
        <div className="flex min-w-0 flex-col items-start gap-6 md:col-span-7">
          <StatusBadge live>{profile.availabilityLabel}</StatusBadge>
          <h1
            id="hero-heading"
            className="font-display text-4xl leading-none font-extrabold tracking-tighter text-balance text-foreground sm:text-5xl lg:text-7xl"
          >
            HRIDOY CHOWDHURY
            <span className="sr-only"> — Full-Stack TypeScript &amp; Next.js Software Engineer</span>
          </h1>
          <p className="max-w-xl text-base text-pretty text-muted-foreground md:text-lg">
            {profile.valueProp}
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link
              href={ROUTES.contact}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong bg-accent px-6 text-center text-sm font-medium text-accent-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              Discuss a Project / Hire Me
            </Link>
            <ResumeTriggerButton resumeAvailable={resumeAvailable} className="min-h-12 px-6" />
          </div>
          <ul className="flex flex-wrap items-center gap-x-1">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} profile (opens in a new tab)`}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 font-mono text-sm text-muted-foreground hover:text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <figure className="flex min-w-0 flex-col overflow-hidden bg-surface ring-1 ring-border-strong md:col-span-5">
          <div className="relative flex h-72 w-full items-center justify-center overflow-hidden bg-surface md:aspect-[4/5] md:h-auto">
            {portraitAvailable ? (
              <Image
                src={PORTRAIT_SRC}
                alt="Hridoy Chowdhury, Full-Stack Software Engineer"
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-top"
              />
            ) : (
              <span
                role="img"
                aria-label="Hridoy Chowdhury monogram"
                className="font-display text-8xl font-extrabold tracking-tighter text-foreground md:text-9xl"
              >
                HC
              </span>
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-4 z-10 size-3 rounded-full bg-accent ring-2 ring-surface"
            />
          </div>
          <figcaption className="border-t border-border-strong px-4 py-3 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {SITE_CONFIG.location.label} · CHATTOGRAM, BD
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
