import { Handshake, Rocket, Stethoscope, Store, Tag, Truck } from "lucide-react";
import type { ContentPage, PageSection } from "./pages";
import {
  aboutKm, base, cities, direction, getCity, localCities, locationPath, nearbyCities, states,
  type CityPlace, type State,
} from "./locations";
import type { Faq } from "@/lib/seo";

/**
 * Builds the page for one state or city at /pcd-pharma-franchise/<slug>/. Each page carries what is true of
 * that place (state, district, nearby cities, distance from Moradabad for the local towns) on top of the shared
 * offer. Same rules as the rest of the site: no certification, MOQ, investment, monopoly or lead-time claims.
 */

export type LocationPage = {
  page: ContentPage;
  faqs: Faq[];
  crumbs: { name: string; path: string }[];
  areaServed: { "@type": string; name: string; containedInPlace?: { "@type": string; name: string } };
};

export const locationUpdated = "2026-12-27";

const heroImages = [
  "/photos/p-capsules.jpg",
  "/photos/blister-line.jpg",
  "/photos/p-tablets.jpg",
  "/photos/f-blister-line.jpg",
  "/photos/p-syrups.jpg",
  "/photos/srl-packing-team.jpg",
  "/photos/p-softgels.jpg",
  "/photos/qc-lab.jpg",
  "/photos/p-bottles.jpg",
];
const sideImages = ["/photos/p-tablets.jpg", "/photos/srl-packing-team.jpg", "/photos/qa-department.jpg", "/photos/p-capsules.jpg", "/photos/plant.jpg"];
const pick = <T,>(list: T[], i: number) => list[i % list.length];

/** "Kochi (Cochin)" when the place has a common older name. */
const label = (x: { name: string; alias?: string }) => (x.alias ? `${x.name} (${x.alias})` : x.name);

const listWords = (items: string[]) => (items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`);

/** First wording that fits Google's ~160-character snippet. */
const fit = (...options: string[]) => options.find((o) => o.length <= 160) ?? options.at(-1)!;
const tail = " 2,000+ formulations, tested and dispatched with batch documents.";

const pcdMessage = (place: string) =>
  `Hello SRL Global, I am from ${place} and I am interested in your PCD pharma franchise. Please share the product list and terms.`;

function offerCards(place: string): PageSection {
  return {
    eyebrow: "Two Ways to Start",
    title: `PCD Franchise or Your Own Brand in ${place}`,
    cols: 2,
    cards: [
      {
        icon: Handshake,
        title: "PCD Pharma Franchise",
        text: `Market a ready range of 2,000+ formulations in ${place}. We manufacture, test, pack and dispatch; you build relationships with doctors and chemists.`,
        href: "/pcd-pharma-franchise",
      },
      {
        icon: Tag,
        title: "Third-Party Manufacturing",
        text: `Sell medicines in ${place} under your own brand name. You choose the products and approve the pack; we make, test and deliver them.`,
        href: "/third-party-manufacturing",
      },
    ],
  };
}

function audienceCards(place: string): PageSection {
  return {
    eyebrow: "Who We Work With",
    title: `Who Can Start With Us in ${place}`,
    cols: 4,
    cards: [
      { icon: Truck, title: "Distributors", text: `Add a reliable range for your customers in ${place}.`, href: "/for-distributors" },
      { icon: Rocket, title: "Medical Reps", text: "Compare PCD and own-brand costs for your first order.", href: "/for-medical-representatives" },
      { icon: Stethoscope, title: "Doctors & Hospitals", text: "A brand of your own for your practice or pharmacy.", href: "/for-doctors" },
      { icon: Store, title: "Medical Stores", text: "Your own brand on your own shelf.", href: "/for-medical-stores" },
    ],
  };
}

const steps = (place: string): PageSection => ({
  eyebrow: "How It Works",
  title: `Start Your Pharma Business in ${place} in Five Steps`,
  dark: true,
  steps: [
    { title: "Share your area", text: `Tell us where in ${place} you work and who you sell to.` },
    { title: "Pick your products", text: "Choose from our list of 2,000+ formulations." },
    { title: "Agree price and terms", text: "We share pricing and samples for your list." },
    { title: "Place your first order", text: "We manufacture, test and pack your order." },
    { title: "Start selling", text: `Stock reaches ${place} with invoice and batch documents.` },
  ],
});

function sharedFaqs(place: string, stateName: string): Faq[] {
  return [
    {
      q: `Does SRL Global offer PCD pharma franchise in ${place}?`,
      a: `Yes. SRL Global offers PCD pharma franchise in ${place}. You choose products from our list of 2,000+ formulations, and we manufacture, test, pack and dispatch each order to ${place} with an invoice and batch documents. Message us on WhatsApp with your area for the product list, prices and terms.`,
    },
    {
      q: `Can I launch my own medicine brand in ${place}?`,
      a: `Yes. With SRL Global third-party manufacturing, doctors, hospitals, medical stores and distributors in ${place} can sell medicines under their own brand name. You choose the products and approve the packing and samples; we manufacture, test every batch and deliver it with a Certificate of Analysis.`,
    },
    {
      q: `What licences do I need to start a pharma franchise in ${stateName}?`,
      a: `Check with the drug control authority in ${stateName} which licences apply to the products you plan to stock and distribute. Describe your premises and whether you will supply retailers or sell directly. Ask a tax adviser to confirm GST registration requirements for your firm.`,
    },
    {
      q: `Who can take a PCD pharma franchise in ${place}?`,
      a: `Distributors, stockists, medical representatives, pharmacists and pharma marketing companies in ${place} can take an SRL Global PCD franchise. Doctors, hospitals and medical stores can also launch their own brand through third-party manufacturing. Confirm eligibility and territory availability with our team.`,
    },
  ];
}

function statePage(s: State, i: number): LocationPage {
  const listed = cities.filter((x) => x.state.slug === s.slug);
  const names = (listed.length ? listed.map((x) => x.name) : [s.capital]).slice(0, 3);
  const local = listed.filter((x) => x.local);
  const region = s.kind === "ut" ? "union territory" : "state";

  const sections: PageSection[] = [
    {
      eyebrow: `Start in ${s.name}`,
      title: `Your Own Pharma Business in ${s.name}`,
      intro: `Distributors, medical reps, doctors and chemists anywhere in ${s.name}, from ${listWords(names)}, can start their own pharma business with SRL Global: a ready PCD range to market, or medicines made under their own brand. We manufacture, test, pack and dispatch; you build your market.`,
      image: pick(sideImages, i),
      list: [
        `PCD franchise range of 2,000+ formulations for ${s.name}`,
        "Medicines under your own brand through third-party manufacturing",
        "Every batch tested, with a Certificate of Analysis",
        `Dispatch anywhere in ${s.name} with invoice and batch documents`,
        "Product list, prices and terms shared on WhatsApp",
      ],
    },
  ];
  if (local.length)
    sections.push({
      id: "near-moradabad",
      eyebrow: "Near Moradabad",
      title: `Towns in ${s.name} Within 100 km of Moradabad`,
      intro: `The SRL group's sales team is based in Moradabad. These towns in ${s.name} are within 100 km of it.`,
      links: local.map((x) => ({ label: x.name, href: locationPath(x.slug), note: aboutKm(x.km) })),
    });
  const others = listed.filter((x) => !x.local);
  if (others.length)
    sections.push({
      id: "cities",
      eyebrow: "Cities",
      title: local.length ? `More Cities in ${s.name}` : `PCD Franchise in ${s.name}'s Major Cities`,
      intro: `Pick your city for local details. Your town not listed? We dispatch anywhere in ${s.name}; tell us your district on WhatsApp.`,
      links: others.map((x) => ({ label: label(x), href: locationPath(x.slug), note: x.district ? `${x.district} district` : undefined })),
    });
  sections.push(offerCards(s.name), audienceCards(s.name), steps(s.name));

  return {
    page: {
      slug: locationPath(s.slug).slice(1),
      updated: locationUpdated,
      serviceType: "PCD pharma franchise",
      seoTitle: `PCD Pharma Franchise in ${s.name}`,
      description: fit(
        `PCD pharma franchise and third-party manufacturing in ${s.name}, including ${listWords(names)}.${tail} Enquire on WhatsApp.`,
        `PCD pharma franchise and third-party manufacturing in ${s.name}, including ${listWords(names)}.${tail}`,
        `PCD pharma franchise and third-party manufacturing in ${s.name}.${tail}`,
        `PCD pharma franchise and own-brand manufacturing in ${s.name}.${tail}`,
      ),
      message: pcdMessage(s.name),
      hero: {
        eyebrow: `PCD Pharma Franchise · ${s.region}`,
        title: `PCD Pharma Franchise in ${s.name}`,
        intro: `Start your own pharma business in ${s.name}, the ${region} with ${s.capital} as its capital. Market our range or launch your own brand; we make, test, pack and dispatch.`,
        image: pick(heroImages, i),
        script: `Your ${s.kind === "ut" ? "Area" : "State"}, Your Business`,
      },
      sections,
      cta: { title: `Start your pharma business in ${s.name}`, text: "Tell us your district and the products you want to sell. We will share the range, prices and terms." },
    },
    faqs: sharedFaqs(s.name, s.name),
    crumbs: [
      { name: "PCD Pharma Franchise", path: "/pcd-pharma-franchise" },
      { name: s.name, path: locationPath(s.slug) },
    ],
    areaServed: { "@type": s.kind === "ut" ? "AdministrativeArea" : "State", name: s.name },
  };
}

function cityPage(x: CityPlace, i: number): LocationPage {
  const s = x.state;
  const where = x.district && x.district !== x.name ? `${x.district} district, ${s.name}` : s.name;
  const isBase = x.slug === "moradabad";
  const fromBase = `${x.name} is ${aboutKm(x.km)} ${direction(base, x)} of Moradabad, where the SRL group's sales team is based`;
  const nearby = isBase ? localCities : nearbyCities(x);

  const intro = isBase
    ? `Moradabad is home to the SRL group's sales team. Distributors, medical reps, doctors and chemists in Moradabad and nearby towns can start their own pharma business with SRL Global: a ready PCD range to market, or medicines made under their own brand.`
    : x.local
      ? `${fromBase}. Distributors, medical reps, doctors and chemists in ${x.name} can start their own pharma business with SRL Global: a ready PCD range to market, or medicines made under their own brand.`
      : `Distributors, medical reps, doctors and chemists in ${x.name}, ${where}, can start their own pharma business with SRL Global: a ready PCD range to market, or medicines made under their own brand. We manufacture, test, pack and dispatch; you build your market.`;

  const sections: PageSection[] = [
    {
      eyebrow: `Start in ${x.name}`,
      title: `Your Own Pharma Business in ${x.name}`,
      intro,
      image: pick(sideImages, i),
      list: [
        `PCD franchise range of 2,000+ formulations for ${x.name}`,
        "Medicines under your own brand through third-party manufacturing",
        "Every batch tested, with a Certificate of Analysis",
        `Dispatch to ${x.name} with invoice and batch documents`,
        "Product list, prices and terms shared on WhatsApp",
      ],
    },
    {
      id: "nearby",
      eyebrow: isBase ? "Within 100 km" : "Nearby",
      title: isBase ? "Towns We Cover Within 100 km of Moradabad" : `Areas Near ${x.name} We Also Cover`,
      intro: isBase
        ? "Distances are straight-line from Moradabad. Your town not listed? We dispatch anywhere in India; tell us your district on WhatsApp."
        : `Also see PCD franchise across ${s.name}, or message us on WhatsApp with your district.`,
      links: [
        ...nearby.map((n) => ({
          label: label(n),
          href: locationPath(n.slug),
          note: isBase ? aboutKm(n.km) : n.state.slug !== s.slug ? n.state.name : undefined,
        })),
        { label: `All of ${s.name}`, href: locationPath(s.slug) },
      ],
    },
    offerCards(x.name),
    audienceCards(x.name),
    steps(x.name),
  ];

  const faqs = sharedFaqs(x.name, s.name);
  if (x.slug === "bareilly") {
    faqs.unshift({
      q: "Does a Bareilly PCD franchise also cover Badaun or Rampur?",
      a: "Ask for each area separately. Send the Moradabad sales team your Bareilly delivery PIN code and list any routes into Badaun or Rampur. Request written confirmation of the towns, products and exclusivity terms covered by the offer.",
    });
  }
  if (x.local && !isBase)
    faqs.push({
      q: `How far is ${x.name} from Moradabad?`,
      a: `${x.name} is ${aboutKm(x.km)} ${direction(base, x)} of Moradabad in a straight line. The SRL group's sales team is based in Moradabad, and partners in ${x.name} can reach the team on call or WhatsApp for the product list, prices and samples.`,
    });

  const title = `PCD Pharma Franchise in ${x.name}`;
  return {
    page: {
      slug: locationPath(x.slug).slice(1),
      updated: locationUpdated,
      serviceType: "PCD pharma franchise",
      seoTitle: title,
      description: x.slug === "bareilly"
        ? "Looking for a PCD pharma franchise in Bareilly? Ask SRL Global’s Moradabad team about territory availability, product prices and delivery to your PIN code."
        : fit(
        `PCD pharma franchise and third-party manufacturing in ${label(x)}, ${where}.${tail} Enquire on WhatsApp.`,
        `PCD pharma franchise and third-party manufacturing in ${label(x)}, ${where}.${tail}`,
        `PCD pharma franchise and third-party manufacturing in ${label(x)}, ${s.name}.${tail}`,
        `PCD pharma franchise and own-brand manufacturing in ${label(x)}.${tail}`,
      ),
      message: pcdMessage(x.name),
      hero: {
        eyebrow: `${x.name}, ${s.name}`,
        title,
        intro: isBase
          ? "Start your own pharma business close to home. Market our range or launch your own brand, with the SRL group's sales team right here in Moradabad."
          : `Start your own pharma business in ${label(x)}. Market our range or launch your own brand; we make, test, pack and dispatch.`,
        image: pick(heroImages, i),
        script: "Your City, Your Business",
      },
      sections,
      cta: { title: `Start your pharma business in ${x.name}`, text: "Tell us your area and the products you want to sell. We will share the range, prices and terms." },
    },
    faqs,
    crumbs: [
      { name: "PCD Pharma Franchise", path: "/pcd-pharma-franchise" },
      { name: s.name, path: locationPath(s.slug) },
      { name: x.name, path: locationPath(x.slug) },
    ],
    areaServed: { "@type": "City", name: x.name, containedInPlace: { "@type": "State", name: s.name } },
  };
}

export function getLocationPage(slug: string): LocationPage | undefined {
  const si = states.findIndex((s) => s.slug === slug);
  if (si >= 0) return statePage(states[si], si);
  const city = getCity(slug);
  if (city) return cityPage(city, cities.indexOf(city));
  return undefined;
}
