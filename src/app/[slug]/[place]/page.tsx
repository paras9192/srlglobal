import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPageView } from "@/components/ContentPageView";
import { locationSlugs } from "@/content/locations";
import { getLocationPage } from "@/content/locationPages";
import { pageMetadata } from "@/lib/seo";

/** State and city pages: /pcd-pharma-franchise/<place>/. Only the franchise page has children. */
export const dynamicParams = false;

export function generateStaticParams() {
  return locationSlugs.map((place) => ({ slug: "pcd-pharma-franchise", place }));
}

async function load(params: PageProps<"/[slug]/[place]">["params"]) {
  const { slug, place } = await params;
  return slug === "pcd-pharma-franchise" ? getLocationPage(place) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/[slug]/[place]">): Promise<Metadata> {
  const loc = await load(params);
  if (!loc) return {};
  return pageMetadata({ title: loc.page.seoTitle, description: loc.page.description, path: `/${loc.page.slug}` });
}

export default async function LocationRoute({ params }: PageProps<"/[slug]/[place]">) {
  const loc = await load(params);
  if (!loc) notFound();
  return <ContentPageView page={loc.page} faqs={loc.faqs} crumbs={loc.crumbs} areaServed={loc.areaServed} />;
}
