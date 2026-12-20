import Link from "next/link";

import { PRIMARY_NAV } from "@/constants/navigation";
import { SITE_CONFIG } from "@/constants/site";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center rounded-full px-3 text-sm text-muted-foreground hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-mono text-xs text-muted-foreground">
          2026 Hridoy Chowdhury · Chattogram, BD
        </p>
        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center gap-x-1">
            {PRIMARY_NAV.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex flex-wrap items-center gap-x-1">
          <li>
            <a
              href={SITE_CONFIG.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Instagram
            </a>
          </li>
          <li>
            <a
              href={SITE_CONFIG.socials.discord}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Discord
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
