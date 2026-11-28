import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Download, Info } from "lucide-react";
import { ProductCatalog } from "@/components/ProductCatalog";
import { CtaBand, JsonLd, PageHero, Section, SectionHeading } from "@/components/ui";
import { catalog, catalogFile, totalProducts } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

const total = totalProducts.toLocaleString("en-IN");
const categoryCount = catalog.categories.length;

export const metadata: Metadata = pageMetadata({
  title: "Product List for PCD Franchise & Own Brand",
  description: `Search ${total}+ formulations across ${categoryCount} therapeutic categories for PCD franchise or your own brand: tablets, capsules, syrups, dry syrups, sachets and injections.`,
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: "Product List", item: `${site.url}/products/` },
          ],
        }}
      />
      <PageHero
        eyebrow="Product List"
        image="/photos/p-capsules.jpg"
        script="Pick Your Range"
        title="Choose the Products for Your Business"
        intro={`${total}+ formulations across ${categoryCount} therapeutic categories, for your PCD franchise or under your own brand.`}
      >
        <a href="#full-list" className="btn btn-light">
          Search the Full List <ArrowRight className="h-4 w-4" />
        </a>
        <a href={catalogFile} download className="btn btn-ghost">
          <Download className="h-4 w-4" /> Download List (Excel)
        </a>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="By Category"
          title="Browse by Therapeutic Category"
          intro="Tap a category to see its products in the full list below. We can also make your own composition."
        />
        <ul className="reveal grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {catalog.categories.map((c, i) => (
            <li key={c.name}>
              <Link
                href={`/products?pcat=${i}#full-list`}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-5 py-4 transition hover:border-accent hover:shadow-[var(--shadow)]"
              >
                <span className="font-semibold text-p900">{c.name}</span>
                <span className="shrink-0 rounded-full bg-p50 px-2.5 py-0.5 text-xs font-bold text-accent">{c.count}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="reveal mt-10 flex items-start gap-3 rounded-2xl border border-accent/30 bg-brand-light/60 p-5 text-sm text-p800">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <span>
            Pick products for your PCD franchise, or tell us which ones you want under your own brand.{" "}
            <Link href="/third-party-manufacturing" className="font-bold underline">
              How own-brand manufacturing works
            </Link>
            .
          </span>
        </p>
      </Section>

      <Section id="full-list" variant="alt">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-10">
          <div className="max-w-2xl">
            <span className="eyebrow">Complete Product List</span>
            <h2 className="h2">Search {total}+ Formulations</h2>
          </div>
          <div className="max-w-md">
            <p className="lead text-[0.97rem]">Search by composition, pick a category or dosage form, and add products to one WhatsApp enquiry.</p>
            <a href={catalogFile} download className="btn btn-outline btn-sm mt-4">
              <Download className="h-4 w-4" /> Download Excel
            </a>
          </div>
        </div>
        <ProductCatalog />
      </Section>

      <CtaBand
        title="Have a product in mind?"
        text="Tell us the composition and pack size. We will share samples and pricing."
        message="Hello SRL Global, I am looking for a product for PCD franchise / my own brand. Please share details."
      />
    </>
  );
}
