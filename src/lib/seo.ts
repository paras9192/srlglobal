import type { Metadata } from "next";
import { site } from "./site";

/** Stable JSON-LD id so every page's schema points at the same organisation entity. */
export const orgId = `${site.url}/#organization`;

/** Social preview used by every page that has no image of its own. */
export const defaultOgImage = { url: "/og-image.jpg", width: 1200, height: 630, alt: "SRL Global: start your own pharma business" };

/**
 * Title, description, canonical and social tags for one page. Next.js replaces (not merges) a parent's
 * openGraph, so every page sets its own; otherwise it would inherit the home page's og:url and title.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  publishedTime,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedTime?: string;
}): Metadata {
  const socialTitle = `${title} | ${site.name}`;
  const images = image ? [image] : [defaultOgImage];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: publishedTime ? "article" : "website",
      ...(publishedTime && { publishedTime }),
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title: socialTitle,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title: socialTitle, description, images },
  };
}

export type Faq = { q: string; a: string };

export const faqJsonLd = (items: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});
