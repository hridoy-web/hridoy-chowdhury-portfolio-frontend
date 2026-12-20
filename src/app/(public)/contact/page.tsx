import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd } from "@/components/shared/server/JsonLd";
import { SectionHeader } from "@/components/shared/server/SectionHeader";
import { ROUTES } from "@/constants/routes";
import { SITE_CONFIG } from "@/constants/site";
import { DualIntentContactForm } from "@/features/contact/components/client/DualIntentContactForm";
import { DirectContactCard } from "@/features/contact/components/server/DirectContactCard";

const PAGE_TITLE = "Contact & Hire Full-Stack Developer";
const PAGE_DESCRIPTION =
  "Hire Hridoy Chowdhury, a remote full-stack TypeScript & Next.js engineer in Chattogram, Bangladesh, for full-stack roles or custom web builds. 24h reply.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  keywords: [
    "Hire Full-Stack Next.js Developer Bangladesh",
    "Remote TypeScript Engineer for Hire",
    "Hridoy Chowdhury Contact",
    "Chattogram Full-Stack Developer",
  ],
  alternates: { canonical: ROUTES.contact },
  openGraph: {
    type: "website",
    url: ROUTES.contact,
    siteName: SITE_CONFIG.name,
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
    description: PAGE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const contactPageUrl = `${SITE_CONFIG.url}${ROUTES.contact}`;

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${contactPageUrl}#contact-page`,
  url: contactPageUrl,
  name: `${PAGE_TITLE} | ${SITE_CONFIG.name}`,
  description: PAGE_DESCRIPTION,
  inLanguage: "en",
  mainEntity: { "@id": `${SITE_CONFIG.url}/#person` },
  isPartOf: { "@id": `${SITE_CONFIG.url}/#website` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
    { "@type": "ListItem", position: 2, name: "Contact", item: contactPageUrl },
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 md:gap-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
              <li>
                <Link
                  href={ROUTES.home}
                  className="inline-flex min-h-11 items-center hover:text-foreground outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                Contact
              </li>
            </ol>
          </nav>

          <SectionHeader
            as="h1"
            index="04"
            label="200 OK · CONTACT"
            title="Start a Conversation"
            titleId="contact-page-heading"
            description="Select whether you are hiring for an engineering role or scoping a client project. Expect a direct technical reply within 24 hours."
          />
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <section
            aria-labelledby="inquiry-form-heading"
            className="min-w-0 lg:col-span-7"
          >
            <h2 id="inquiry-form-heading" className="sr-only">
              Inquiry Form
            </h2>
            <DualIntentContactForm />
          </section>
          <div className="min-w-0 lg:col-span-5">
            <DirectContactCard />
          </div>
        </div>
      </div>
    </>
  );
}
