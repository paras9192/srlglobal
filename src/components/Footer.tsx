import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { footerLinks, site, whatsappLink } from "@/lib/site";
import { Logo } from "./Logo";

function CurrentYear() {
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className="relative mt-auto bg-p900 text-[#c9d6e2] before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-[linear-gradient(90deg,transparent,var(--color-turq),transparent)]">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.2fr_1.5fr_1fr]">
        <div>
          <Logo light size={52} />
          <p className="mt-5 max-w-xs text-sm text-[#9fb2c4]">
            PCD pharma franchise and third-party manufacturing. Start your own pharma business with your own brand, made with
            care in our factory.
          </p>
          <p className="mt-4 text-sm text-[#9fb2c4]">
            Part of the SRL group, alongside{" "}
            <a href={site.sisterSite.url} target="_blank" rel="noopener" className="font-semibold text-accent2 hover:underline">
              {site.sisterSite.name}
            </a>
            .
          </p>
        </div>
        <div>
          <h2 className="mb-4 font-serif text-lg text-white">Quick Links</h2>
          <ul className="grid grid-cols-2 gap-x-6 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-2 transition hover:text-accent2">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-4 font-serif text-lg text-white">Get in Touch</h2>
          <ul className="space-y-1 text-sm">
            <li>
              <a href={site.phoneHref} className="flex items-center gap-2 py-2 transition hover:text-accent2">
                <Phone className="h-4 w-4 text-accent2" /> {site.phone}
              </a>
            </li>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener" className="flex items-center gap-2 py-2 transition hover:text-accent2">
                <MessageCircle className="h-4 w-4 text-accent2" /> Chat on WhatsApp
              </a>
            </li>
          </ul>
          <p className="mt-6 font-script text-3xl text-accent2">{site.tagline}</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-[#8399ad]">
        © <CurrentYear /> {site.legalName}. All Rights Reserved.
      </div>
    </footer>
  );
}
