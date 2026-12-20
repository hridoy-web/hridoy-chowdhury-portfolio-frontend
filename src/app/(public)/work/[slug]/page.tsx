import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/shared/server/JsonLd";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { SanitizedCodeCard } from "@/features/projects/components/client/SanitizedCodeCard";
import { ArchitectureFlow } from "@/features/projects/components/server/ArchitectureFlow";
import { CaseStudyHero } from "@/features/projects/components/server/CaseStudyHero";
import { ChallengeCallout } from "@/features/projects/components/server/ChallengeCallout";
import { ProjectPreview } from "@/features/projects/components/server/ProjectPreview";
import {
  getAllProjectSlugs,
  getNextProject,
  getProjectBySlug,
} from "@/features/projects/services/projects.service";

type CaseStudyPageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Case Study Not Found", robots: { index: false, follow: false } };

  const { title, description, keywords } = project.seo;
  const path = `/work/${slug}`;

  return {
    title: { absolute: title },
    description,
    keywords: [...keywords],
    alternates: { canonical: path },
    openGraph: { type: "article", url: path, title, description, siteName: SITE_CONFIG.name },
    twitter: { card: "summary_large_image", title, description },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = await getNextProject(slug);
  const pageUrl = `${SITE_CONFIG.url}/work/${project.slug}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_CONFIG.url}/#projects` },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${pageUrl}#software`,
    name: project.title,
    description: project.seo.description,
    url: project.liveUrl,
    mainEntityOfPage: pageUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    author: { "@id": `${SITE_CONFIG.url}/#person` },
    creator: { "@id": `${SITE_CONFIG.url}/#person` },
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={softwareJsonLd} />
      <article className="mx-auto w-full max-w-6xl px-4 pb-16 md:px-8 md:pb-24">
        <CaseStudyHero project={project} />

        <div className="flex flex-col gap-16 md:gap-24">
          <section
            aria-labelledby="business-heading"
            className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
              <h2 id="business-heading" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Business Problem &amp; Product Value
              </h2>
              <p
                data-slot="direct-answer"
                className="max-w-prose border-l-2 border-accent pl-4 text-base leading-relaxed text-pretty text-foreground"
              >
                {project.geoDirectAnswer}
              </p>
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-xs text-muted-foreground uppercase">Business Value</h3>
                <p className="max-w-prose text-sm leading-relaxed text-pretty text-foreground">
                  {project.businessValue}
                </p>
              </div>
            </div>
            <div className="min-w-0 lg:col-span-5">
              <ProjectPreview slug={project.slug} />
            </div>
          </section>

          <ArchitectureFlow project={project} />

          {project.sanitizedCodeSnippet ? (
            <section aria-labelledby="code-heading" className="flex min-w-0 flex-col gap-6">
              <h2 id="code-heading" className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Sanitized Production Code
              </h2>
              <SanitizedCodeCard snippet={project.sanitizedCodeSnippet} />
            </section>
          ) : null}

          <ChallengeCallout project={project} />

          <nav aria-label="Case study navigation" className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            {nextProject ? (
              <Link
                href={`/work/${nextProject.slug}`}
                className="flex min-h-11 min-w-0 flex-col gap-2 rounded-xl border border-border-strong bg-surface p-6 outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
              >
                <span className="font-mono text-xs text-muted-foreground uppercase">
                  Next Project · {nextProject.index}
                </span>
                <span className="text-2xl font-bold text-foreground">{nextProject.title}</span>
                <span className="text-sm text-pretty text-muted-foreground">{nextProject.oneLineImpact}</span>
              </Link>
            ) : null}
            <Link
              href={ROUTES.contact}
              className="flex min-h-12 min-w-0 flex-col justify-center gap-2 rounded-xl border border-border-strong bg-accent p-6 text-accent-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
            >
              <span className="font-mono text-xs uppercase">Next step</span>
              <span className="text-2xl font-bold">Discuss a Similar Project / Hire Me</span>
            </Link>
          </nav>
        </div>
      </article>
    </>
  );
}
