import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CardGrid, CtaBand, Eyebrow, FaqSection, JsonLd, PageHero, Section, SectionHeading, Ticks } from "@/components/ui";
import { PackGrid } from "@/components/PackGrid";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { getPage, pages } from "@/content/pages";
import { pageFaqs } from "@/content/faqs";
import { orgId, pageMetadata } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  return pageMetadata({ title: page.seoTitle, description: page.description, path: `/${page.slug}` });
}

export default async function ContentPage({ params }: PageProps<"/[slug]">) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const faqs = pageFaqs[page.slug];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: "Home", item: site.url },
            { name: page.seoTitle, item: `${site.url}/${page.slug}/` },
          ].map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
        }}
      />
      {page.serviceType && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            name: page.seoTitle,
            serviceType: page.serviceType,
            description: page.description,
            url: `${site.url}/${page.slug}/`,
            provider: { "@id": orgId },
            areaServed: { "@type": "Country", name: "India" },
          }}
        />
      )}

      <PageHero {...page.hero}>
        <a href={whatsappLink(page.message)} target="_blank" rel="noopener" className="btn btn-wa">
          <WhatsAppIcon /> Talk to Us on WhatsApp
        </a>
        <Link href="/contact#enquiry" className="btn btn-ghost">
          Send an Enquiry <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      {page.sections.map((s, i) => {
        const variant = s.dark ? "dark" : i % 2 === 1 ? "alt" : undefined;
        if (s.image && !s.cards && !s.steps)
          return (
            <Section key={s.title} id={s.id} variant={variant}>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className={`reveal ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  {s.eyebrow && <Eyebrow>{s.eyebrow}</Eyebrow>}
                  <h2 className="h2">{s.title}</h2>
                  {s.intro && <p className="lead mt-4 text-[1.02rem]">{s.intro}</p>}
                  {s.list && (
                    <div className="mt-7">
                      <Ticks items={s.list} light={s.dark} />
                    </div>
                  )}
                </div>
                <div className="reveal relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[var(--shadow)]">
                  <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              </div>
            </Section>
          );
        return (
          <Section key={s.title} id={s.id} variant={variant}>
            <SectionHeading eyebrow={s.eyebrow} title={s.title} intro={s.intro} />
            {s.packs && <PackGrid />}
            {s.cards && <CardGrid items={s.cards} cols={s.cols} />}
            {s.list && (
              <div className="reveal grid gap-x-10 gap-y-3 md:grid-cols-2">
                <Ticks items={s.list.slice(0, Math.ceil(s.list.length / 2))} light={s.dark} />
                <Ticks items={s.list.slice(Math.ceil(s.list.length / 2))} light={s.dark} />
              </div>
            )}
            {s.steps && (
              <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] lg:gap-5">
                <span className={`absolute left-0 right-0 top-6 hidden h-0.5 lg:block ${s.dark ? "bg-white/15" : "bg-line"}`} aria-hidden />
                {s.steps.map((step, n) => (
                  <li key={step.title} className="reveal relative" style={{ transitionDelay: `${n * 80}ms` }}>
                    <span
                      className={`relative flex h-12 w-12 items-center justify-center rounded-full border-4 font-serif text-lg ${
                        s.dark ? "border-p900 bg-accent text-p900" : "border-white bg-p800 text-white shadow-[0_0_0_1px_var(--color-line)]"
                      }`}
                    >
                      {n + 1}
                    </span>
                    <h3 className={`mt-4 font-bold ${s.dark ? "text-white" : "text-p900"}`}>{step.title}</h3>
                    <p className={`mt-1 text-sm ${s.dark ? "text-[#a9bdcf]" : "text-muted"}`}>{step.text}</p>
                  </li>
                ))}
              </ol>
            )}
          </Section>
        );
      })}
      {faqs && <FaqSection items={faqs} variant={page.sections.length % 2 === 1 ? "alt" : undefined} />}
      <CtaBand {...page.cta} message={page.message} />
    </>
  );
}
