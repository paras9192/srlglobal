import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CardGrid, CtaBand, Eyebrow, FaqSection, JsonLd, PageHero, Section, SectionHeading, Ticks } from "@/components/ui";
import { PackGrid } from "@/components/PackGrid";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import type { ContentPage } from "@/content/pages";
import { orgId, type Faq } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

/**
 * Renders a data-driven content page: the service and audience pages (`[slug]`) and the state and city
 * pages under /pcd-pharma-franchise/. Breadcrumbs go from Home through `crumbs` to this page.
 */
export function ContentPageView({
  page,
  faqs,
  crumbs = [{ name: page.seoTitle, path: `/${page.slug}` }],
  areaServed = { "@type": "Country", name: "India" },
}: {
  page: ContentPage;
  faqs?: Faq[];
  crumbs?: { name: string; path: string }[];
  areaServed?: object;
}) {
  const url = `${site.url}/${page.slug}/`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [{ name: "Home", item: site.url }, ...crumbs.map((c) => ({ name: c.name, item: `${site.url}${c.path}/` }))].map(
            (crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb }),
          ),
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
            url,
            provider: { "@id": orgId },
            areaServed,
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

      {crumbs.length > 1 && (
        <nav aria-label="Breadcrumb" className="container-x pt-6 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li>
              <Link href="/" className="hover:text-accent">
                Home
              </Link>
            </li>
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                <span aria-hidden>/</span>
                {i === crumbs.length - 1 ? (
                  <span aria-current="page" className="font-semibold text-p900">
                    {c.name}
                  </span>
                ) : (
                  <Link href={c.path} className="hover:text-accent">
                    {c.name}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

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
            {s.links && (
              <ul className="reveal grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white px-3 py-2.5 text-sm transition sm:px-4 sm:py-3 sm:text-base hover:border-accent hover:shadow-[var(--shadow)]"
                    >
                      <span>
                        <span className="block font-bold text-p900 group-hover:text-accent">{l.label}</span>
                        {l.note && <span className="block text-xs text-muted">{l.note}</span>}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-accent" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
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
