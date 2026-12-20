import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";

import { ThemeProvider } from "@/components/shared/client/ThemeProvider";
import { JsonLd } from "@/components/shared/server/JsonLd";
import { Toaster } from "@/components/ui/sonner";
import { SITE_CONFIG } from "@/constants/site";
import { MotionProvider } from "@/lib/motion";

import "./globals.css";

const display = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const DESCRIPTION =
  "Hridoy Chowdhury is a full-stack TypeScript and Next.js software engineer in Chattogram, Bangladesh, building Node.js, Express, PostgreSQL and MongoDB products.";

const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Hridoy Chowdhury",
  },
  description: DESCRIPTION,
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: DESCRIPTION,
    creator: "@hridoyChyWebDev",
  },
  ...(GSC_VERIFICATION
    ? {
        verification: {
          google: GSC_VERIFICATION,
        },
      }
    : {}),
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f2ec" },
    { media: "(prefers-color-scheme: dark)", color: "#14161b" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_CONFIG.url}/#person`,
  name: SITE_CONFIG.name,
  alternateName: SITE_CONFIG.alternateNames,
  jobTitle: SITE_CONFIG.role,
  url: SITE_CONFIG.url,
  email: `mailto:${SITE_CONFIG.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE_CONFIG.location.locality,
    addressRegion: SITE_CONFIG.location.region,
    addressCountry: SITE_CONFIG.location.countryCode,
  },
  knowsAbout: SITE_CONFIG.knowsAbout,
  sameAs: [
    SITE_CONFIG.socials.github,
    SITE_CONFIG.socials.linkedin,
    SITE_CONFIG.socials.x,
    SITE_CONFIG.socials.instagram,
    SITE_CONFIG.socials.kinefelen,
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_CONFIG.url}/#website`,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.title,
  description: DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": `${SITE_CONFIG.url}/#person` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} h-full motion-safe:scroll-smooth`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd data={personJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-accent focus:px-5 focus:text-sm focus:font-medium focus:text-accent-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
