import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";
import { locationUpdated } from "@/content/locationPages";
import { locationPath, locationSlugs } from "@/content/locations";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Pages are served with a trailing slash (trailingSlash: true); listing that exact form avoids a 301 per URL.
const url = (path: string) => `${site.url}${path}/`;
// Only publish <lastmod> where we know the real date.
const date = (iso?: string) => (iso ? new Date(iso) : undefined);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: url(""), lastModified: date("2026-12-27"), changeFrequency: "weekly", priority: 1, images: [`${site.url}/og-image.jpg`] },
    ...pages.map((p) => ({ url: url(`/${p.slug}`), lastModified: date(p.updated), changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: url("/products"), lastModified: date("2026-11-27"), changeFrequency: "monthly", priority: 0.8 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.6 },
    ...locationSlugs.map((slug) => ({ url: url(locationPath(slug)), lastModified: date(locationUpdated), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
