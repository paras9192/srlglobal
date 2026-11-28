import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Plus } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { type Faq, faqJsonLd } from "@/lib/seo";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`eyebrow ${light ? "!text-accent2" : ""}`}>{children}</span>;
}

/** Heading on the left, supporting line on the right (stacks on mobile). */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
}) {
  if (center)
    return (
      <div className="reveal mx-auto mb-12 max-w-3xl text-center">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="h2">{title}</h2>
        {intro && <p className="lead mt-4 text-[1.02rem]">{intro}</p>}
      </div>
    );
  return (
    <div className="reveal mb-10 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end md:gap-10">
      <div className="max-w-2xl">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 className="h2">{title}</h2>
      </div>
      {intro && <p className="lead max-w-md text-[0.97rem]">{intro}</p>}
    </div>
  );
}

export function Section({
  id,
  variant,
  children,
}: {
  id?: string;
  variant?: "alt" | "dark";
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`sec ${variant ?? ""}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  script,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  script?: string;
  /** Optional photo or illustration that fades in from the right. */
  image?: string;
  /** Optional actions rendered under the intro. */
  children?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden />
      {image && (
        <div className="pointer-events-none absolute inset-0 opacity-30 md:left-auto md:w-[50%] md:opacity-100 md:[mask-image:linear-gradient(to_right,transparent,#000_45%)]" aria-hidden>
          <Image src={image} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover opacity-75" />
        </div>
      )}
      <div className={`container-x relative ${image ? "md:[&>*]:max-w-[54%]" : ""}`}>
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="max-w-3xl font-serif text-[clamp(2.3rem,5vw,4rem)] leading-[1.05]">{title}</h1>
        <p className="mt-4 max-w-[52ch] text-[1.05rem] text-[#cbd8e4]">{intro}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
      <span
        className="pointer-events-none absolute bottom-24 right-[6%] hidden -rotate-[8deg] font-script text-[clamp(2rem,3.4vw,3rem)] leading-none text-accent2/90 [text-shadow:0_2px_16px_rgba(24,42,61,.9)] md:block"
        aria-hidden
      >
        {script ?? "Your Brand, Our Promise"}
      </span>
      <svg className="absolute inset-x-0 -bottom-px h-14 w-full md:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden>
        <path d="M0 80V40C240 0 480 0 720 30s480 50 720 10v40z" fill="#fff" />
      </svg>
    </section>
  );
}

export type CardItem = { icon?: LucideIcon; title: string; text: string; href?: string; points?: string[]; image?: string };

const gridCols = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
  5: "sm:grid-cols-2 lg:grid-cols-5",
} as const;

export function CardGrid({ items, cols = 3 }: { items: CardItem[]; cols?: 2 | 3 | 4 | 5 }) {
  return (
    <div className={`grid gap-5 ${gridCols[cols]}`}>
      {items.map(({ icon: Icon, title, text, href, points, image }, i) => {
        const content = (
          <>
            {Icon && (
              <span className="card-icon">
                <Icon className="h-6 w-6" />
              </span>
            )}
            <h3 className="card-title mb-2 text-[1.08rem] font-bold">{title}</h3>
            <p className="card-text text-[0.9rem] leading-relaxed">{text}</p>
            {points && (
              <ul className="card-text mt-4 space-y-1.5 text-sm">
                {points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            )}
            {href && (
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-accent">
                Learn more <ArrowRight className="h-4 w-4" />
              </span>
            )}
          </>
        );
        const body = image ? (
          <>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={image} alt={title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6">{content}</div>
          </>
        ) : (
          content
        );
        const cls = `card reveal ${image ? "group !p-0" : ""}`;
        const style = { transitionDelay: `${(i % 4) * 80}ms` };
        return href ? (
          <Link key={title} href={href} className={`${cls} block`} style={style}>
            {body}
          </Link>
        ) : (
          <div key={title} className={cls} style={style}>
            {body}
          </div>
        );
      })}
    </div>
  );
}

export function Ticks({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((t) => (
        <li key={t} className={`flex gap-3 ${light ? "text-[#e3ebf2]" : "text-ink"}`}>
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">✓</span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({
  title = "Ready to start your own pharma business?",
  text = "Tell us your city and what you want to sell. Our team will guide you from the first step.",
  message,
}: {
  title?: string;
  text?: string;
  /** Pre-filled WhatsApp message for this page. */
  message?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,var(--color-p800),var(--color-p700))] py-16 text-white md:py-[70px]">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/25 blur-3xl" aria-hidden />
      <div className="container-x relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="reveal">
          <h2 className="max-w-[22ch] font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{title}</h2>
          <p className="mt-2 text-[#c9d6e2]">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={whatsappLink(message)} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon /> Start on WhatsApp
          </a>
          <Link href="/contact#enquiry" className="btn btn-ghost">
            Send an Enquiry <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

/**
 * Question-and-answer section with FAQPage schema. Answers stay in the HTML while collapsed, so search
 * engines and AI assistants can read and quote them; keep each answer to a direct 40-60 word reply.
 */
export function FaqSection({
  items,
  title = "Frequently Asked Questions",
  intro,
  variant,
}: {
  items: Faq[];
  title?: string;
  intro?: string;
  variant?: "alt";
}) {
  return (
    <Section id="faq" variant={variant}>
      <JsonLd data={faqJsonLd(items)} />
      <SectionHeading eyebrow="FAQ" title={title} intro={intro} center />
      <div className="reveal mx-auto max-w-3xl divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
        {items.map(({ q, a }, i) => (
          <details key={q} className="group px-5 md:px-7" open={i === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
              <h3 className="text-[1.02rem] font-bold text-p900">{q}</h3>
              <Plus className="h-5 w-5 shrink-0 text-accent transition duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="-mt-1 pb-6 leading-relaxed text-muted">{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
