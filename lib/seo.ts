/**
 * lib/seo.ts
 *
 * Small helpers for building consistent Next.js Metadata objects and
 * JSON-LD structured data across the site.
 */
import type { Metadata } from "next";
import { OPERATOR_NAME, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";
import { SITE_URL } from "@/lib/utils";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function buildMetadata({ title, description, path, image, noIndex }: BuildMetadataArgs): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const ogImage = image ?? `${SITE_URL}/og-default.png`;

  return {
    // Bare `title`, not `fullTitle`: the root layout (app/(site)/layout.tsx)
    // already declares a title.template ("%s | PermitBridge") that Next.js
    // applies to this value automatically. Returning fullTitle here made
    // the two stack into "X | PermitBridge | PermitBridge" on every page
    // that uses buildMetadata(). Open Graph/Twitter titles aren't covered
    // by Next's title-template mechanism, so they still need fullTitle.
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    description: SITE_DESCRIPTION,
    founder: { "@type": "Person", name: OPERATOR_NAME },
    sameAs: [],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function articleJsonLd(args: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  /** Set only where the page shows a byline; otherwise the organization is the author. */
  authorName?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: args.title,
    description: args.description,
    url: `${SITE_URL}${args.path}`,
    datePublished: args.publishedAt,
    dateModified: args.updatedAt,
    author: args.authorName ? { "@type": "Person", name: args.authorName } : { "@type": "Organization", name: SITE_NAME },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
  };
}
