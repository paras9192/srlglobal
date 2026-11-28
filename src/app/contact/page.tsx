import type { Metadata } from "next";
import { MessageCircle, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FaqSection, PageHero, Section } from "@/components/ui";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { homeFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/seo";
import { audienceMessages, site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact SRL Global for PCD pharma franchise and third-party manufacturing under your own brand. Call or WhatsApp ${site.phone}.`,
  path: "/contact",
});

const quick = [
  { label: "I am a doctor", message: audienceMessages.doctor },
  { label: "We are a hospital", message: audienceMessages.hospital },
  { label: "I run a medical store", message: audienceMessages.store },
  { label: "I am a distributor", message: audienceMessages.distributor },
  { label: "I want to start a pharma company", message: audienceMessages.founder },
];

export default function ContactPage() {
  const ways = [
    { icon: MessageCircle, title: "WhatsApp", value: site.phone, href: whatsappLink(), external: true },
    { icon: Phone, title: "Call", value: site.phone, href: site.phoneHref, external: false },
  ];
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start Your Pharma Business"
        intro="Call, WhatsApp or send the short form below. Tell us your city and what you want to sell, and our team will reply with the next steps."
        image="/photos/srl-packing-team.jpg"
        script="We're Here to Help"
      />

      <Section id="enquiry">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="reveal">
            <span className="eyebrow">Get in Touch</span>
            <h2 className="h2">Talk to Our Team</h2>
            <p className="lead mt-4 max-w-md">The quickest way to reach us is WhatsApp. Pick the message that fits you, or write your own.</p>
            <div className="mt-7 grid gap-3 sm:max-w-md">
              {ways.map(({ icon: Icon, title, value, href, external }) => (
                <a
                  key={title}
                  href={href}
                  {...(external && { target: "_blank", rel: "noopener" })}
                  className="flex items-center gap-4 rounded-xl border border-line bg-white p-4 transition hover:border-accent hover:shadow-[var(--shadow)]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-p100 text-p700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">{title}</span>
                    <span className="font-bold text-p900">{value}</span>
                  </span>
                </a>
              ))}
            </div>
            <h3 className="mt-9 text-sm font-extrabold uppercase tracking-[0.1em] text-muted">Quick WhatsApp messages</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {quick.map((q) => (
                <li key={q.label}>
                  <a
                    href={whatsappLink(q.message)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/40 bg-[#25D366]/10 px-3.5 py-2 text-sm font-semibold text-[#128c4b] transition hover:bg-[#25D366] hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4" /> {q.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-3xl bg-p50 p-2 sm:p-3">
            <EnquiryForm />
          </div>
        </div>
      </Section>

      <FaqSection items={homeFaqs} variant="alt" />
    </>
  );
}
