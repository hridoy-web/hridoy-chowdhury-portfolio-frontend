import { ArrowUpRight } from "lucide-react";

import { StatusBadge } from "@/components/shared/server/StatusBadge";
import { SITE_CONFIG } from "@/constants/site";
import { CopyEmailButton } from "@/features/contact/components/client/CopyEmailButton";
import { getPortfolioProfile } from "@/features/portfolio/services/portfolio.service";

const VERIFIED_SOCIALS = [
  { label: "GitHub", href: SITE_CONFIG.socials.github },
  { label: "LinkedIn", href: SITE_CONFIG.socials.linkedin },
  { label: "X", href: SITE_CONFIG.socials.x },
  { label: "Discord", href: SITE_CONFIG.socials.discord },
] as const;

export async function DirectContactCard() {
  const profile = await getPortfolioProfile();

  return (
    <aside
      aria-labelledby="direct-contact-heading"
      className="flex min-w-0 flex-col gap-6 rounded-xl border border-border-strong bg-surface p-6 md:p-8"
    >
      <div className="flex flex-col gap-3">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          Direct Channels
        </p>
        <h2
          id="direct-contact-heading"
          className="text-2xl font-bold tracking-tight text-foreground"
        >
          Reach Out Directly
        </h2>
        <StatusBadge live className="w-fit">
          {profile.replyPromise}
        </StatusBadge>
      </div>

      <address className="flex min-w-0 flex-col gap-6 not-italic">
        <dl className="flex min-w-0 flex-col gap-5 border-y border-border py-5">
          <div className="flex min-w-0 flex-col gap-1">
            <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Email
            </dt>
            <dd className="min-w-0">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-sm font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
            </dd>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Location
            </dt>
            <dd className="text-sm text-foreground">
              {`${SITE_CONFIG.location.locality}, ${SITE_CONFIG.location.region}, ${SITE_CONFIG.location.country}`}
              <span className="mt-1 block font-mono text-xs text-muted-foreground">
                {`${SITE_CONFIG.location.label} · UTC+6 (Remote Worldwide)`}
              </span>
            </dd>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <dt className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
              Availability
            </dt>
            <dd className="text-sm text-pretty text-foreground">{profile.availabilityLabel}</dd>
          </div>
        </dl>

        <CopyEmailButton className="w-full" />

        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Verified Profiles
          </p>
          <ul className="grid min-w-0 grid-cols-2 gap-2.5">
            {VERIFIED_SOCIALS.map((item) => (
              <li key={item.label} className="min-w-0">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} profile (opens in a new tab)`}
                  className="inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-full border border-border-strong bg-background px-4 text-sm font-medium text-foreground hover:bg-muted outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                >
                  <span className="truncate">{item.label}</span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </address>
    </aside>
  );
}
