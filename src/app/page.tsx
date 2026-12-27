import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight, BadgeCheck, Building2, ClipboardCheck, Factory, FlaskConical, Phone, Rocket,
  ShieldCheck, Stethoscope, Store, Truck,
} from "lucide-react";
import { Eyebrow, FaqSection, Section, SectionHeading, Ticks } from "@/components/ui";
import { VideoTile } from "@/components/VideoTile";
import { EnquiryForm } from "@/components/EnquiryForm";
import { LogoMark } from "@/components/Logo";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { homeFaqs } from "@/content/faqs";
import { packFormats } from "@/content/packs";
import { PackGrid } from "@/components/PackGrid";
import { audienceMessages, site, whatsappLink } from "@/lib/site";

const packingLine = { title: "Our blister packing line", src: "/videos/srl-packing-line.mp4", poster: "/videos/srl-packing-line.jpg" };

type Audience = { icon: LucideIcon; tag: string; title: string; text: string; message: string; href: string; wide?: boolean };

const audiences: Audience[] = [
  {
    icon: Stethoscope,
    tag: "Doctors & Clinics",
    title: "Launch a brand you trust, with your name behind it",
    text: "Your own range in the molecules you prescribe every day, made to the quality you would give your own family.",
    message: audienceMessages.doctor,
    href: "/for-doctors",
    wide: true,
  },
  {
    icon: Building2,
    tag: "Hospitals & Nursing Homes",
    title: "A hospital brand for your in-house pharmacy",
    text: "Tablets, capsules, syrups and more under your hospital's name, supplied with batch documents every time.",
    message: audienceMessages.hospital,
    href: "/for-hospitals",
    wide: true,
  },
  {
    icon: Store,
    tag: "Medical Stores & Chemists",
    title: "Your own brand on your own shelf",
    text: "Stock products that carry your name next to the big companies, and build a range customers ask for by name.",
    message: audienceMessages.store,
    href: "/for-medical-stores",
  },
  {
    icon: Truck,
    tag: "Distributors & PCD Companies",
    title: "A franchise for your area, with steady supply",
    text: "A ready product list, made and dispatched by us, so you can grow your territory with confidence.",
    message: audienceMessages.distributor,
    href: "/for-distributors",
  },
  {
    icon: Rocket,
    tag: "Medical Representatives",
    title: "Start your own pharma company as an MR",
    text: "Plan your first territory, compare PCD and own-brand costs, and build a shortlist for your first order.",
    message: audienceMessages.mr,
    href: "/for-medical-representatives",
  },
];

const services = [
  {
    eyebrow: "Ready range, your territory",
    title: "PCD Pharma Franchise",
    who: "For distributors, PCD companies and medical reps starting out.",
    image: "/photos/p-capsules.jpg",
    points: [
      "A ready list of products you can start selling straight away",
      "Products made, tested and packed in our own factory",
      "Dispatch across India with invoice and batch details",
      "A team you can call or WhatsApp whenever you need help",
    ],
    message: audienceMessages.pcd,
    href: "/pcd-pharma-franchise",
  },
  {
    eyebrow: "Your brand, our factory",
    title: "Third-Party Manufacturing",
    who: "For pharma companies and founders launching their own brands.",
    image: "/photos/blister-line.jpg",
    points: [
      "Your brand name on every strip, bottle and carton",
      "Choose from our formulations or share your own composition",
      "Packaging and carton design done together with you",
      "Every batch tested, with a Certificate of Analysis",
    ],
    message: audienceMessages.thirdParty,
    href: "/third-party-manufacturing",
  },
];

const steps = [
  { t: "Say hello on WhatsApp", s: "Tell us your city, your customers and what you want to sell." },
  { t: "Choose your products", s: "Pick from our product list or share your own composition." },
  { t: "Name and design your brand", s: "Brand name, artwork and carton design, done together." },
  { t: "Approve samples and price", s: "See the real pack and agree the price before production." },
  { t: "We make, test and dispatch", s: "Every batch tested, documented and sent to your door." },
];

const quality = [
  { img: "/photos/qc-lab.jpg", t: "Quality control lab" },
  { img: "/photos/clean-corridor.jpg", t: "Clean manufacturing areas" },
  { img: "/photos/qa-department.jpg", t: "QA & documentation" },
  { img: "/photos/f-blister-line.jpg", t: "Automated packing" },
];

export default function Home() {
  return (
    <>
      {/* Hero: copy first on mobile, the plant visual beside it from lg */}
      <section className="relative overflow-hidden bg-[radial-gradient(900px_500px_at_0%_0%,#e2f5f3,transparent_60%),#fbfcfd] pb-16 pt-[92px] md:pb-24 md:pt-[116px]">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div className="rise">
            <Eyebrow>PCD Pharma Franchise · Third-Party Manufacturing</Eyebrow>
            <h1 className="font-serif text-[clamp(2.5rem,7vw,4.6rem)] leading-[1.02] text-p900">
              Start Your Own
              <span className="block text-accent">Pharma Business.</span>
            </h1>
            <p className="mt-5 max-w-[34rem] text-[1.02rem] leading-relaxed text-muted md:text-[1.12rem]">
              Join SRL Global as a PCD partner or have medicines made under your own brand. We work with
              medical representatives, distributors and pharma companies across India.
            </p>
            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-wa justify-center">
                <WhatsAppIcon /> Start on WhatsApp
              </a>
              <Link href="/#how-it-works" className="btn btn-outline justify-center">
                How It Works <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-2" aria-label="Who we work with">
              {[
                { icon: Truck, tag: "PCD Partners", href: "/pcd-pharma-franchise" },
                { icon: Rocket, tag: "Medical Representatives", href: "/for-medical-representatives" },
                { icon: Factory, tag: "Third-Party Manufacturing", href: "/third-party-manufacturing" },
              ].map(({ icon: Icon, tag, href }) => (
                <li key={tag}>
                  <Link href={href} className="flex hover:border-accent hover:text-accent items-center gap-1.5 rounded-full border border-line bg-white py-1.5 pl-2 pr-3 text-[0.78rem] font-semibold text-p900">
                    <Icon className="h-4 w-4 text-accent" aria-hidden /> {tag}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rise relative pb-12 sm:pb-10" style={{ animationDelay: "120ms" }}>
            <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] rounded-bl-[42%_34%] bg-p100 shadow-[0_30px_60px_-34px_rgba(24,42,61,.5)] sm:aspect-[4/3]">
              <Image src="/photos/plant.jpg" alt="Pharmaceutical manufacturing plant" fill priority sizes="(min-width: 1024px) 52vw, 100vw" className="hero-zoom object-cover" />
              <div className="absolute inset-0 bg-[radial-gradient(520px_300px_at_0%_0%,rgba(255,255,255,.75),transparent_70%)]" aria-hidden />
              <p className="absolute left-[5%] top-[5%] -rotate-[6deg] font-script text-[clamp(1.9rem,5.2vw,3.3rem)] leading-[0.95] text-p800 [text-shadow:0_0_14px_#fff,0_0_26px_#fff]" aria-hidden>
                Your Brand,
                <span className="block pl-[0.6em]">Your Dream,</span>
                <span className="block pl-[1.4em] text-accent">Our Promise</span>
              </p>
              <div className="absolute right-[4%] top-[6%] hidden border-l-[3px] border-turq bg-white/85 py-1.5 pl-3 pr-4 text-[0.7rem] font-extrabold leading-[2.1] tracking-[0.12em] text-p900 backdrop-blur min-[480px]:block md:text-[0.78rem]">
                YOUR BRAND
                <br />
                OUR FACTORY
                <br />
                ONE PROMISE
              </div>
            </div>

            <svg className="pointer-events-none absolute bottom-6 left-0 h-8 w-full sm:bottom-5" viewBox="0 0 600 32" preserveAspectRatio="none" aria-hidden>
              <path d="M0 6 C 120 30, 260 30, 380 22 S 540 6, 600 8" fill="none" stroke="var(--color-turq)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>

            <div className="absolute inset-x-3 bottom-0 flex items-center justify-between gap-3 rounded-2xl bg-white/95 p-3 shadow-[0_24px_50px_-24px_rgba(24,42,61,.45)] backdrop-blur-xl sm:inset-x-auto sm:right-[6%] sm:gap-6 sm:rounded-full sm:pl-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <LogoMark size={40} />
                <div className="min-w-0">
                  <p className="font-serif text-[1.15rem] leading-tight text-p900 sm:text-[1.35rem]">SRL GLOBAL</p>
                  <p className="truncate text-xs text-muted sm:text-sm">{site.tagline}</p>
                </div>
              </div>
              <Link href="/pcd-pharma-franchise" className="btn btn-primary btn-sm shrink-0 whitespace-nowrap">
                <span><span className="hidden sm:inline">Explore </span>Franchise</span> <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The emotional centre of the site */}
      <Section variant="dark">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div className="reveal">
            <Eyebrow light>Your Pharma Journey</Eyebrow>
            <h2 className="font-serif text-[clamp(1.9rem,3.8vw,3.1rem)] leading-[1.1] text-white">
              You have spent years building trust for someone else&apos;s brand.{" "}
              <span className="text-accent2">Put that trust behind your own name.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed text-[#b9c9d8]">
              Every big pharma company started with one product and one person who believed in it. You already know the
              doctors, the chemists and the market. We bring the factory, the quality team and the packing line, so your
              brand can reach patients with the quality it deserves.
            </p>
            <div className="mt-7">
              <Ticks
                light
                items={[
                  "Your name on every strip, bottle and carton",
                  "Our factory, quality lab and packing line behind every batch",
                  "A team that guides you from the first step to the first dispatch",
                ]}
              />
            </div>
            <a href={whatsappLink(audienceMessages.founder)} target="_blank" rel="noopener" className="btn btn-wa mt-8">
              <WhatsAppIcon /> Start Your Journey
            </a>
          </div>
          <div className="reveal grid grid-cols-[1.4fr_1fr] items-end gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image src="/photos/srl-packing-team.jpg" alt="The SRL packing team checking packs on the packing floor" fill sizes="(min-width: 1024px) 28vw, 58vw" className="object-cover" />
            </div>
            <VideoTile {...packingLine} ambient />
          </div>
        </div>
      </Section>

      {/* Audiences */}
      <Section id="who-we-serve">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Your Own Brand, Whoever You Are"
          intro="Find a starting point for your business, from a first sales territory to an established pharmacy."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {audiences.map(({ icon: Icon, tag, title, text, message, href, wide }, i) => (
            <div key={tag} className={`card reveal flex flex-col ${wide ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2 lg:col-span-2" : ""}`} style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
              <span className="card-icon">
                <Icon className="h-6 w-6" />
              </span>
              <span className="text-[0.72rem] font-extrabold uppercase tracking-[0.1em] text-accent">{tag}</span>
              <h3 className="card-title mt-1.5 text-[1.15rem] font-bold leading-snug">{title}</h3>
              <p className="card-text mt-2 flex-1 text-[0.92rem] leading-relaxed">{text}</p>
              <a href={whatsappLink(message)} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-[#25D366]/12 px-4 py-2 text-sm font-bold text-[#128c4b] transition hover:bg-[#25D366] hover:text-white">
                <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
              </a>
              <Link href={href} className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-bold text-accent hover:underline">
                Learn more <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Services */}
      <Section id="services" variant="alt">
        <SectionHeading
          eyebrow="Our Services"
          title="Two Ways to Start Your Pharma Business"
          intro="Sell a ready range in your area, or launch medicines under your own brand. Many partners start with one and add the other as they grow."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.title} className="card reveal group flex flex-col !p-0">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-p900/70 to-transparent" aria-hidden />
                <span className="absolute bottom-4 left-6 font-script text-3xl text-white">{s.eyebrow}</span>
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-8">
                <h3 className="font-serif text-[1.9rem] leading-tight text-p900">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.who}</p>
                <div className="mt-5 flex-1">
                  <Ticks items={s.points} />
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={whatsappLink(s.message)} target="_blank" rel="noopener" className="btn btn-wa btn-sm">
                    <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
                  </a>
                  <Link href={s.href} className="btn btn-outline btn-sm">
                    Learn More <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Packing */}
      <Section id="packing">
        <SectionHeading
          eyebrow="World-Class Packing"
          title="A Pack You Will Be Proud to Put Your Name On"
          intro="Your customers judge a medicine by its pack first. These are real packs from the SRL range, and your brand gets the same care, from the strip to the carton."
        />
        <PackGrid />
        <div className="reveal mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-p50 p-6 md:flex-row md:items-center md:p-8">
          <div>
            <h3 className="text-[1.05rem] font-bold text-p900">Packing formats for your brand</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {packFormats.map((f) => (
                <li key={f} className="rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-p800">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <a href={whatsappLink(audienceMessages.packing)} target="_blank" rel="noopener" className="btn btn-primary shrink-0">
            Ask for Pack Samples <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </Section>

      {/* How it works: a real sequence, so the steps are numbered */}
      <Section id="how-it-works" variant="alt">
        <SectionHeading eyebrow="How It Works" title="From Idea to Your First Dispatch" intro="Five simple steps. Our team is with you at every one of them." center />
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <span className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-[linear-gradient(90deg,transparent,var(--color-turq),transparent)] lg:block" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.t} className={`reveal relative text-center ${i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
              <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-p800 font-serif text-2xl text-white shadow-[0_12px_24px_-12px_rgba(24,42,61,.8)] ring-8 ring-p50">
                {i + 1}
              </span>
              <h3 className="mt-5 text-[1.02rem] font-bold text-p900">{s.t}</h3>
              <p className="mx-auto mt-2 max-w-[24ch] text-sm leading-relaxed text-muted">{s.s}</p>
            </li>
          ))}
        </ol>
        <div className="reveal mt-12 flex justify-center">
          <a href={whatsappLink()} target="_blank" rel="noopener" className="btn btn-wa">
            <WhatsAppIcon /> Take Step One on WhatsApp
          </a>
        </div>
      </Section>

      {/* Quality */}
      <Section id="quality">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <Eyebrow>World-Class Quality</Eyebrow>
            <h2 className="h2">Your Name Is on the Pack. Our Quality Is in It.</h2>
            <p className="mt-2 font-script text-[1.65rem] text-accent sm:text-3xl">Every batch, every time</p>
            <p className="lead mt-5">
              When a patient trusts your brand, they are trusting our factory. That is why every batch is made in hygienic,
              controlled areas and checked by our own quality team before it leaves.
            </p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { i: FlaskConical, t: "Tested in-house", s: "Raw materials, in-process stages and finished products" },
                { i: ClipboardCheck, t: "Certificate of Analysis", s: "With every batch we release" },
                { i: ShieldCheck, t: "Batch records", s: "Complete manufacturing records for traceability" },
                { i: Factory, t: "Our own factory", s: "Manufacturing, QC and packing under one roof" },
              ].map(({ i: Icon, t, s }) => (
                <li key={t} className="flex gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-p100 text-p700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-bold text-p900">{t}</span>
                    <span className="block text-sm text-muted">{s}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal grid grid-cols-2 gap-4">
            {quality.map((q, i) => (
              <figure key={q.img} className={`relative overflow-hidden rounded-2xl ${i % 2 === 1 ? "translate-y-6" : ""}`}>
                <div className="relative aspect-[4/5]">
                  <Image src={q.img} alt={q.t} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-p900/85 to-transparent p-3 pt-10 text-sm font-bold text-white">{q.t}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      <FaqSection items={homeFaqs} variant="alt" intro="Straight answers to the questions people ask before starting their own pharma business." />

      {/* Enquiry */}
      <section id="enquiry" className="sec dark scroll-mt-20">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="reveal">
            <Eyebrow light>Get Started</Eyebrow>
            <h2 className="h2">Start Your Pharma Business Today</h2>
            <p className="mt-2 font-script text-3xl text-accent2">Your Brand, Our Promise</p>
            <p className="lead mt-5 max-w-md">
              Tell us a little about yourself. The form opens WhatsApp with your details typed in, and our team replies
              with the next steps.
            </p>
            <div className="mt-8 grid gap-3 sm:max-w-md">
              <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-accent2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <WhatsAppIcon />
                </span>
                <span>
                  <span className="block text-xs text-[#9fb2c4]">WhatsApp</span>
                  <span className="font-bold text-white">{site.phone}</span>
                </span>
              </a>
              <a href={site.phoneHref} className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-accent2">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-white">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs text-[#9fb2c4]">Call us</span>
                  <span className="font-bold text-white">{site.phone}</span>
                </span>
              </a>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-[#9fb2c4]">
              <BadgeCheck className="h-4 w-4 text-accent2" /> Part of the SRL group, the team behind {site.sisterSite.name}.
            </p>
          </div>
          <div className="reveal">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
