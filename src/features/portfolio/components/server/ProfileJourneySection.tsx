import { Suspense } from "react";

import { SectionHeader } from "@/components/shared/server/SectionHeader";
import {
  GitHubProofCard,
  GitHubProofSkeleton,
} from "@/features/portfolio/components/server/GitHubProofCard";
import {
  getJourneyTimeline,
  getPortfolioProfile,
} from "@/features/portfolio/services/portfolio.service";

export async function ProfileJourneySection() {
  const [profile, timeline] = await Promise.all([
    getPortfolioProfile(),
    getJourneyTimeline(),
  ]);

  return (
    <section
      id="about"
      aria-labelledby="profile-heading"
      className="section-defer mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-12 md:px-8 md:py-20"
    >
      <SectionHeader
        index="03"
        label="PROFILE"
        title="About & Journey"
        titleId="profile-heading"
        className="pb-8"
      />

      <div className="grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-6">
          <div className="flex flex-col gap-5">
            {profile.aboutParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="max-w-prose text-base leading-relaxed text-pretty text-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <Suspense fallback={<GitHubProofSkeleton />}>
            <GitHubProofCard />
          </Suspense>
        </div>

        <div className="min-w-0 lg:col-span-6">
          <ol aria-label="Career and education timeline" className="border-y border-border">
            {timeline.map((item) => (
              <li
                key={item.id}
                className="flex min-w-0 flex-col gap-1.5 border-t border-border py-5 first:border-t-0"
              >
                <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
                  {item.dateTime && item.endDateTime && item.endPeriod ? (
                    <>
                      <time dateTime={item.dateTime}>{item.period}</time>
                      {" – "}
                      <time dateTime={item.endDateTime}>{item.endPeriod}</time>
                    </>
                  ) : item.dateTime ? (
                    <time dateTime={item.dateTime}>{item.period}</time>
                  ) : (
                    item.period
                  )}
                </p>
                <h3 className="text-base font-semibold tracking-tight text-foreground md:text-lg">
                  {item.title}
                </h3>
                <p className="max-w-prose text-sm leading-relaxed text-pretty text-muted-foreground">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
