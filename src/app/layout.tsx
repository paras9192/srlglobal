import type { Metadata } from "next";
import { Manrope, DM_Serif_Display, Allura } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatWidget } from "@/components/ChatWidget";
import { RevealObserver } from "@/components/Reveal";
import { JsonLd } from "@/components/ui";
import { site } from "@/lib/site";
import { defaultOgImage, orgId } from "@/lib/seo";
import { pages } from "@/content/pages";
import { locationPath, locationSlugs } from "@/content/locations";

// Routes that start with the dark PageHero (header sits transparent over them).
const darkHeroPaths = ["/products", "/contact", ...pages.map((p) => `/${p.slug}`), ...locationSlugs.map(locationPath)];

const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"] });
const dmSerif = DM_Serif_Display({ variable: "--font-dm-serif", subsets: ["latin"], weight: "400" });
const allura = Allura({ variable: "--font-allura", subsets: ["latin"], weight: "400" });

const homeTitle = "SRL Global | Start Your Own Pharma Business: PCD Franchise & Third-Party Manufacturing";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: homeTitle, template: "%s | SRL Global" },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: "/",
    title: homeTitle,
    description: site.description,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", images: [defaultOgImage] },
  alternates: { canonical: "/" },
  verification: {
    ...(site.verification.google && { google: site.verification.google }),
    ...(site.verification.bing && { other: { "msvalidate.01": site.verification.bing } }),
  },
};

const { street, city, region, postalCode, country } = site.address;

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.legalName,
      alternateName: "SRL Inc",
      slogan: site.tagline,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/logo-mark.png` },
      image: `${site.url}${defaultOgImage.url}`,
      description: site.description,
      ...(site.email && { email: site.email }),
      telephone: "+91-9456145087",
      ...(city && {
        address: { "@type": "PostalAddress", streetAddress: street, addressLocality: city, addressRegion: region, postalCode, addressCountry: country },
      }),
      ...(site.sameAs.length > 0 && { sameAs: site.sameAs }),
      knowsAbout: [
        "PCD pharma franchise",
        "Third-party pharmaceutical manufacturing",
        "Private label medicines",
        "Pharmaceutical packaging",
        "Starting a pharma company in India",
      ],
      areaServed: "IN",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-9456145087",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${dmSerif.variable} ${allura.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Marks that JavaScript runs, so .reveal sections only start hidden when the fade-in can actually play. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="flex min-h-full flex-col">
        <JsonLd data={siteJsonLd} />
        <Header darkHeroPaths={darkHeroPaths} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidget />
        <RevealObserver />
      </body>
    </html>
  );
}
