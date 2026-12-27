import {
  BadgeCheck, Boxes, Building2, ClipboardList, Cog, Droplets, Eye, Factory, FileCheck2, FileText, FlaskConical,
  Handshake, HeartPulse, Layers, Microscope, Package, Palette, Phone, Pill, Rocket, Scale, Search, ShieldCheck,
  Stethoscope, Store, Tag, Target, Thermometer, Truck, Users, Wind,
} from "lucide-react";
import type { CardItem } from "@/components/ui";
import { audienceMessages } from "@/lib/site";
import { aboutKm, localCities, locationPath, states } from "./locations";

export type PageSection = {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  cards?: CardItem[];
  cols?: 2 | 3 | 4 | 5;
  list?: string[];
  steps?: { title: string; text: string }[];
  dark?: boolean;
  /** Shows the section as text + image side by side (for sections without cards or steps). */
  image?: string;
  /** Shows the grid of real pack shots. */
  packs?: boolean;
  /** Compact grid of links, e.g. the cities on a location page. */
  links?: { label: string; href: string; note?: string }[];
};

export type ContentPage = {
  slug: string;
  seoTitle: string;
  description: string;
  hero: { eyebrow: string; title: string; intro: string; image?: string; script?: string };
  sections: PageSection[];
  cta?: { title: string; text: string };
  /** Pre-filled WhatsApp message for this page's buttons. */
  message?: string;
  /** ISO date of the last substantial content change; published as <lastmod> in the sitemap. */
  updated?: string;
  /** schema.org serviceType; adds a Service schema for service pages. */
  serviceType?: string;
};

/** Categories most PCD partners and clinics start with (names match the product list). */
const coreSegments = [
  "Antibiotics",
  "Pain relief & anti-inflammatory",
  "Cold, cough & respiratory",
  "Gastro & digestive care",
  "Cardiac & blood pressure",
  "Diabetes & metabolic",
  "Vitamins, minerals & supplements",
  "Joint & bone health",
];

const updated = "2026-11-27";

export const pages: ContentPage[] = [
  {
    slug: "for-medical-representatives",
    updated: "2026-12-27",
    seoTitle: "How to Start a Pharma Company as a Medical Representative",
    description: "New to pharma sales? Compare a PCD franchise with launching your own brand in India. Plan your territory, first order and working capital with SRL Global.",
    message: audienceMessages.mr,
    hero: {
      eyebrow: "For Medical Representatives in India",
      title: "Start Your Own Pharma Company as an MR",
      intro: "As a medical representative (MR), you can market an existing range through a PCD franchise or hire a third-party manufacturer to make medicines under your own brand. Neither route requires you to own a factory.",
      image: "/photos/srl-packing-team.jpg",
    },
    sections: [
      {
        title: "Which route fits your first territory?",
        cols: 2,
        cards: [
          { icon: Truck, title: "PCD franchise", text: "Choose this route if you want a ready product range. Ask which products are available in your district, what the first order costs and how reorders work.", href: "/pcd-pharma-franchise" },
          { icon: Tag, title: "Your own brand", text: "Choose third-party manufacturing if you want your name on the pack. Compare minimum batches, artwork costs and dispatch dates for each product.", href: "/third-party-manufacturing" },
        ],
      },
      {
        title: "How to plan your first order",
        steps: [
          { title: "Map a sales route", text: "Choose a district and list the towns you can visit regularly. Set a weekly travel budget." },
          { title: "Check demand", text: "Ask local stockists which pack sizes move regularly and how often they reorder. Use those estimates to shortlist products." },
          { title: "Check requirements", text: "Confirm the registrations and licences for your planned activities with your state drug control office and a tax adviser before trading." },
          { title: "Compare quotes", text: "Request prices for the same strength, form and pack size. Check whether freight and packaging are included." },
          { title: "Plan replenishment", text: "Compare the time needed to sell the minimum order with shelf life, customer payment terms and reorder lead time." },
        ],
      },
      {
        title: "How much stock can you sell in a month?",
        intro: "Suppose five outlets each expect to buy four boxes a month. That gives you an estimate of 20 boxes a month. A quote for 60 boxes would tie up three months of stock at that pace. This example illustrates the calculation only.",
        image: "/photos/p-tablets.jpg",
        list: [
          "For each product, multiply the quoted price per box by the number of boxes.",
          "Add freight, any separate artwork charges and other upfront costs.",
          "Allow for travel and reorders before customers pay their invoices.",
          "If sales are slower than expected, check how long your cash will last.",
        ],
      },
      {
        title: "What to send SRL Global",
        intro: "For example, “I’m a new MR in Bareilly. I’m comparing a PCD franchise with my own brand. Please check territory availability and quote for the attached product list, including pack sizes, minimum orders and repeat supply times.”",
        links: [
          { label: "Shortlist products", href: "/products" },
          { label: "Compare packaging", href: "/your-brand-packaging" },
          { label: "Review quality checks", href: "/quality" },
          { label: "Business setup guide", href: "/start-your-pharma-business" },
        ],
      },
    ],
    cta: { title: "Discuss your first order", text: "Send your district and shortlist on WhatsApp to compare the two routes." },
  },
  {
    slug: "start-your-pharma-business",
    updated: "2026-12-27",
    seoTitle: "How to Start Your Own Pharma Business in India",
    description:
      "Start your own pharma company with SRL Global. Choose PCD franchise or your own brand, and we guide you from products and branding to manufacturing and dispatch.",
    message: audienceMessages.founder,
    hero: {
      eyebrow: "Start Your Pharma Business",
      title: "How to Start a Pharma Business in India",
      intro:
        "Choose your market, check local business requirements and compare a PCD franchise with launching your own brand. SRL Global helps you select products, plan packaging and arrange supply.",
      image: "/photos/srl-packing-team.jpg",
      script: "Your Dream, Our Promise",
    },
    sections: [
      {
        eyebrow: "Why Start Your Own",
        title: "Stop Building Someone Else's Brand",
        intro:
          "Every year you sell for another company builds their name, not yours. With your own brand, the trust you earn from doctors, chemists and patients stays with you.",
        image: "/photos/p-tablets.jpg",
        list: [
          "Your brand name on every strip, bottle and carton",
          "You choose the products, the prices and the market",
          "The goodwill you build stays with your company",
          "Grow from a few products to a full range, at your own pace",
        ],
      },
      {
        eyebrow: "Two Ways to Start",
        title: "Pick the Path That Fits You",
        links: [{ label: "Guide for medical representatives", href: "/for-medical-representatives" }],
        cols: 2,
        cards: [
          {
            icon: Truck,
            title: "PCD Pharma Franchise",
            text: "Market a ready range of medicines in your area. We manufacture, pack and dispatch; you build relationships and sales.",
            href: "/pcd-pharma-franchise",
          },
          {
            icon: Tag,
            title: "Third-Party Manufacturing",
            text: "Launch medicines under your own brand name. You choose the products and the pack; we make, test and deliver them.",
            href: "/third-party-manufacturing",
          },
        ],
      },
      {
        eyebrow: "Before You Begin",
        title: "What You Need to Get Started",
        intro: "Most people are surprised how little it takes to begin. Here is what to have in place.",
        cols: 4,
        cards: [
          { icon: Target, title: "Your Market", text: "Which city, which doctors, chemists or hospitals you will sell to." },
          { icon: Tag, title: "Your Brand Name", text: "A name you are proud of. We bring it to life on the pack." },
          { icon: FileText, title: "Your Licences", text: "Check which drug licences and GST requirements apply to your business." },
          { icon: Boxes, title: "A Starting List", text: "A few fast-moving products to begin with. Add more as you grow." },
        ],
      },
      {
        eyebrow: "Your Journey",
        title: "From Idea to Your First Dispatch",
        steps: [
          { title: "Say hello on WhatsApp", text: "Tell us your city, your customers and what you want to sell." },
          { title: "Choose your products", text: "Pick from our product list or share your own composition." },
          { title: "Name and design your brand", text: "Brand name, artwork and carton design, done together." },
          { title: "Approve samples and price", text: "See the real pack and agree the price before production." },
          { title: "We make, test and dispatch", text: "Every batch tested, documented and sent to your door." },
        ],
      },
      {
        eyebrow: "You Are Not Alone",
        title: "We Are With You at Every Step",
        intro: "Starting a business is a big decision. You will always have a team to call, and you will see everything before you commit.",
        image: "/photos/lab-team.jpg",
        list: [
          "One team to talk to on WhatsApp or phone",
          "Samples and pricing before you place an order",
          "Every batch tested, with a Certificate of Analysis",
          "Dispatch across India with invoice and batch details",
        ],
      },
    ],
    cta: { title: "Your pharma company is one message away", text: "Tell us your city and what you want to sell. We will reply with the next steps." },
  },
  {
    slug: "pcd-pharma-franchise",
    updated: "2026-12-27",
    serviceType: "PCD pharma franchise",
    seoTitle: "PCD Pharma Franchise Company in India",
    description:
      "Become an SRL Global PCD partner in India. Browse 2,000+ formulations and ask about franchise availability, first-order pricing and terms for your district.",
    message: audienceMessages.pcd,
    hero: {
      eyebrow: "PCD Pharma Franchise",
      title: "Become a PCD Pharma Franchise Partner in India",
      intro: "As a PCD partner, you market SRL Global’s existing range in your area. We manufacture, test, pack and dispatch your order. Send your district and preferred products to check availability and prices.",
      image: "/photos/p-capsules.jpg",
      script: "Your Area, Your Business",
    },
    sections: [
      {
        eyebrow: "What You Get",
        title: "What to check before taking a PCD franchise",
        intro: "Ask for the towns and products covered in writing. Confirm whether rights are exclusive, how long they last and whether renewal depends on order targets. Compare the first order and repeat order terms separately.",
        cards: [
          { icon: Boxes, title: "A Wide Range", text: "2,000+ formulations across 22 therapeutic categories to build your list from.", href: "/products" },
          { icon: Tag, title: "Your Brand Name", text: "Want your own brand too? Products can be packed in your artwork and labels.", href: "/third-party-manufacturing" },
          { icon: FileCheck2, title: "Batch Documents", text: "Certificate of Analysis and batch records with every order." },
          { icon: ShieldCheck, title: "Consistent Quality", text: "Every batch tested and released by our quality team." },
          { icon: Truck, title: "Dispatch Across India", text: "Safe packing and dispatch to your area." },
          { icon: Phone, title: "A Team You Can Reach", text: "Call or WhatsApp us for orders, samples and support." },
        ],
      },
      {
        eyebrow: "Build Your List",
        title: "Segments for Your PCD Range",
        intro: "Start with the segments your doctors prescribe most, then add more. Search the full list of 2,000+ products any time.",
        image: "/photos/p-tablets.jpg",
        list: coreSegments,
      },
      {
        eyebrow: "Who It Is For",
        title: "Who Takes a PCD Franchise With Us",
        cards: [
          { icon: Truck, title: "Distributors & Stockists", text: "Add a reliable range to the products you already supply.", href: "/for-distributors" },
          { icon: Rocket, title: "Medical Reps Starting Out", text: "Plan your territory and estimate your first stock order.", href: "/for-medical-representatives" },
          { icon: Handshake, title: "PCD Companies", text: "Fill the gaps in your list with products from one factory." },
        ],
      },
      {
        eyebrow: "How It Works",
        title: "Start Your PCD Franchise in Five Steps",
        steps: [
          { title: "Share your area", text: "Tell us your district and who you sell to." },
          { title: "Pick your products", text: "Choose from our list of 2,000+ formulations." },
          { title: "Agree price and terms", text: "We share pricing and samples for your list." },
          { title: "Place your first order", text: "We manufacture, test and pack your order." },
          { title: "Start selling", text: "Stock arrives with invoice and batch documents." },
        ],
      },
      {
        id: "near-moradabad",
        eyebrow: "Near Moradabad",
        title: "PCD Franchise in Moradabad and Towns Within 100 km",
        intro: "The SRL group's sales team is based in Moradabad. Pick your town for local details.",
        links: [
          { label: "Moradabad", href: locationPath("moradabad") },
          ...localCities.map((x) => ({ label: x.name, href: locationPath(x.slug), note: aboutKm(x.km) })),
        ],
      },
      {
        id: "states",
        eyebrow: "Across India",
        title: "PCD Pharma Franchise in Every State",
        intro: "We dispatch across India. Pick your state to see the cities we cover there.",
        links: states.map((s) => ({ label: s.name, href: locationPath(s.slug), note: s.region })),
      },
    ],
    cta: { title: "Become an SRL Global PCD partner", text: "Tell us your area and the products you want to market. We will share the range, prices and terms." },
  },
  {
    slug: "third-party-manufacturing",
    updated: "2026-12-27",
    serviceType: "Third-party pharmaceutical manufacturing",
    seoTitle: "Third-Party Pharma Manufacturing in India",
    description:
      "Request a third-party pharma manufacturing quote for tablets, capsules or syrups under your brand. Check pack options, minimum quantities and dispatch times.",
    message: audienceMessages.thirdParty,
    hero: {
      eyebrow: "Third-Party Manufacturing",
      title: "Third-Party Pharma Manufacturing for Your Brand",
      intro: "SRL Global manufactures, tests and packs medicines for pharma companies and new brand owners in India. Choose a formulation from our catalogue or send your own specifications for review.",
      image: "/photos/blister-line.jpg",
      script: "Your Name on Every Pack",
    },
    sections: [
      {
        eyebrow: "Contract Manufacturing",
        title: "How to request a manufacturing quote",
        intro: "Send one line per product with the composition, strength, dosage form, pack size and number of packs. Include the delivery city and whether you have artwork ready.",
        cols: 3,
        cards: [
          { icon: Search, title: "Choose a formulation", text: "Search the product list and add the items you want to a WhatsApp enquiry.", href: "/products" },
          { icon: Package, title: "Specify the pack", text: "For example, 100 boxes of 10 strips with 10 tablets per strip means 10,000 tablets. Specify blister or Alu-Alu packing.", href: "/your-brand-packaging" },
          { icon: ClipboardList, title: "Compare the offer", text: "Ask for the minimum order quantity (MOQ), price per pack, artwork charges, freight and dispatch time after approval." },
        ],
      },
      {
        eyebrow: "What We Do",
        title: "Manufacturing, testing and packaging",
        cards: [
          { icon: Factory, title: "Manufacturing", text: "Your products made in our facility to agreed specifications." },
          { icon: FlaskConical, title: "Your Composition", text: "Choose from our formulations or share your own composition." },
          { icon: Palette, title: "Packaging Design", text: "Carton and label artwork prepared with you for approval.", href: "/your-brand-packaging" },
          { icon: Microscope, title: "Quality Testing", text: "Raw material, in-process and finished product testing.", href: "/quality" },
          { icon: FileText, title: "Documentation", text: "CoA and batch records to support your licences and registrations." },
          { icon: Cog, title: "Room to Grow", text: "From trial batches to large commercial volumes." },
        ],
      },
      {
        eyebrow: "Dosage Forms",
        title: "What We Can Make for You",
        intro: "Pick from 2,000+ formulations, or tell us the composition you need and we will tell you what is possible.",
        image: "/photos/f-blister-line.jpg",
        list: ["Tablets", "Hard capsules", "Softgels", "Syrups and suspensions", "Ointments and gels", "Powders and sachets"],
      },
      {
        eyebrow: "Who We Make Brands For",
        title: "Own Brands for Every Kind of Partner",
        cols: 4,
        cards: [
          { icon: Stethoscope, title: "Doctors", text: "A brand of your own for your practice.", href: "/for-doctors" },
          { icon: Building2, title: "Hospitals", text: "A hospital brand for your pharmacy.", href: "/for-hospitals" },
          { icon: Store, title: "Medical Stores", text: "Your own brand on your own shelf.", href: "/for-medical-stores" },
          { icon: Truck, title: "Distributors", text: "Your company's own brands, made by us.", href: "/for-distributors" },
        ],
      },
      {
        eyebrow: "How It Works",
        title: "Your Brand in Five Steps",
        steps: [
          { title: "Choose", text: "Select products from our list or share a composition." },
          { title: "Brand", text: "Share your brand name and logo." },
          { title: "Approve", text: "Confirm samples, artwork and pricing." },
          { title: "Manufacture", text: "We produce, test and pack your order." },
          { title: "Dispatch", text: "Delivered with batch documents." },
        ],
      },
    ],
    cta: { title: "Request a third-party manufacturing quote", text: "Share the products you have in mind. We will come back with samples and pricing." },
  },
  {
    slug: "your-brand-packaging",
    updated,
    seoTitle: "Pharma Packaging & Carton Design for Your Brand",
    description:
      "World-class packing for your own brand of medicines: Alu-Alu and blister packs, bottles, respules, sprays and printed cartons, designed together with you.",
    message: audienceMessages.packing,
    hero: {
      eyebrow: "Your Brand & Packing",
      title: "World-Class Packing With Your Name On It",
      intro: "Patients and chemists judge a medicine by its pack first. We make sure your brand looks as good as the medicine inside.",
      image: "/photos/f-blister-line.jpg",
      script: "Packed With Pride",
    },
    sections: [
      {
        id: "packs",
        eyebrow: "Real Packs",
        title: "Packs From the SRL Range",
        intro: "Real packs from the SRL range. Your brand gets the same care, from the strip to the carton.",
        packs: true,
      },
      {
        eyebrow: "Packing Options",
        title: "The Right Pack for Every Product",
        cards: [
          { icon: Pill, title: "Tablets & Capsules", text: "Alu-Alu packs, blister packs and strips." },
          { icon: Droplets, title: "Liquids", text: "PET and glass bottles for syrups and suspensions." },
          { icon: Wind, title: "Respules & Sprays", text: "Respules in foil pouches, and oral spray bottles." },
          { icon: Layers, title: "Softgels & Sachets", text: "Softgel packs and sachets for powders." },
          { icon: Package, title: "Printed Cartons", text: "Mono cartons with your brand name, artwork and product details." },
          { icon: Boxes, title: "Shipper Cartons", text: "Outer cartons that keep your stock safe in transit." },
        ],
      },
      {
        eyebrow: "Design",
        title: "How We Design Your Pack",
        intro: "You see and approve everything before a single carton is printed.",
        image: "/photos/p-bottles.jpg",
        list: [
          "Share your brand name and logo, or ask us to help with the artwork",
          "We prepare the carton and label artwork for your approval",
          "You approve a printed sample before production",
          "Premium finishes like UV, drip-off and embossing for a standout pack",
        ],
      },
    ],
    cta: { title: "Want to see pack samples?", text: "Tell us your product and we will share packing options for your brand." },
  },
  {
    slug: "for-doctors",
    updated,
    seoTitle: "Own Brand Medicines for Doctors & Clinics",
    description:
      "Doctors and clinics can launch their own brand of medicines with SRL Global: choose the products, approve the pack, and we manufacture and test every batch.",
    message: audienceMessages.doctor,
    hero: {
      eyebrow: "For Doctors & Clinics",
      title: "A Medicine Brand That Carries Your Trust",
      intro: "Launch your own range in the medicines you know best, made to the quality you would want for your own family.",
      image: "/photos/lab-team.jpg",
      script: "Care You Can Trust",
    },
    sections: [
      {
        eyebrow: "Why Doctors Choose Us",
        title: "Quality You Can Put Your Name To",
        cards: [
          { icon: ShieldCheck, title: "Tested Every Batch", text: "Every batch checked in our lab, with a Certificate of Analysis." },
          { icon: Tag, title: "Your Name, Your Range", text: "Products under a brand name you choose, in the strengths you want." },
          { icon: Store, title: "Available Near You", text: "Supply your clinic pharmacy and the chemists near your practice." },
        ],
      },
      {
        eyebrow: "Popular Ranges",
        title: "Ranges Clinics Start With",
        intro: "Pick the segments that match your practice. Our full list has 2,000+ formulations.",
        image: "/photos/p-syrups.jpg",
        list: [
          "Antibiotics",
          "Pain relief & anti-inflammatory",
          "Gastro & digestive care",
          "Cold, cough & respiratory",
          "Vitamins, minerals & supplements",
          "Diabetes & cardiac care",
        ],
      },
      {
        eyebrow: "How It Works",
        title: "Your Brand in Four Steps",
        steps: [
          { title: "Tell us your practice", text: "Your speciality and the products you want." },
          { title: "Choose a brand name", text: "We bring it to life on the pack." },
          { title: "Approve samples", text: "See the pack and agree the price." },
          { title: "We make and deliver", text: "Tested, documented and ready to stock." },
        ],
      },
    ],
    cta: { title: "Start your own medicine brand", text: "Tell us your speciality and the products you have in mind. We will guide you from there." },
  },
  {
    slug: "for-hospitals",
    updated,
    seoTitle: "Hospital Own Brand Medicines for Your Pharmacy",
    description:
      "Hospitals and nursing homes can stock their in-house pharmacy with their own brand of medicines, made, tested and supplied with batch documents by SRL Global.",
    message: audienceMessages.hospital,
    hero: {
      eyebrow: "For Hospitals & Nursing Homes",
      title: "Your Hospital's Own Brand for Your Pharmacy",
      intro: "Give your in-house pharmacy a range under your hospital's name, made, tested and supplied with documents for every batch.",
      image: "/photos/clean-corridor.jpg",
      script: "Your Hospital, Your Brand",
    },
    sections: [
      {
        eyebrow: "What You Get",
        title: "A Range Built Around Your Hospital",
        cols: 4,
        cards: [
          { icon: Building2, title: "Your Hospital's Name", text: "A brand range for your in-house pharmacy." },
          { icon: Boxes, title: "The Range You Use", text: "Tablets, capsules, syrups and more across the segments your doctors prescribe." },
          { icon: FileCheck2, title: "Documents Every Batch", text: "Certificate of Analysis and batch records for your files." },
          { icon: Truck, title: "Planned Supply", text: "Orders made and dispatched to your hospital." },
        ],
      },
      {
        eyebrow: "Who It Is For",
        title: "Built for Hospitals and Nursing Homes",
        intro: "Whether you run one nursing home or a group of hospitals, your pharmacy can carry your own name.",
        image: "/photos/qa-department.jpg",
        list: ["Multispecialty hospitals", "Nursing homes and maternity homes", "Clinics with an in-house pharmacy", "Hospital groups and trusts"],
      },
      {
        eyebrow: "How It Works",
        title: "Your Hospital Brand in Four Steps",
        steps: [
          { title: "Share your list", text: "The products your pharmacy uses most." },
          { title: "Choose a brand name", text: "Your hospital's name or a new one." },
          { title: "Approve samples", text: "See the packs and agree the prices." },
          { title: "Regular supply", text: "Tested batches with documents, every order." },
        ],
      },
    ],
    cta: { title: "Give your pharmacy its own brand", text: "Share the products your pharmacy uses most. We will come back with options and pricing." },
  },
  {
    slug: "for-medical-stores",
    updated,
    seoTitle: "Own Brand Medicines for Medical Stores & Chemists",
    description:
      "Medical stores, chemists and pharmacy chains can launch their own brand of medicines with SRL Global, with world-class packing and every batch tested.",
    message: audienceMessages.store,
    hero: {
      eyebrow: "For Medical Stores & Chemists",
      title: "Your Own Brand on Your Own Shelf",
      intro: "Stock medicines that carry your store's name next to the big companies, and build a range your customers ask for by name.",
      image: "/photos/p-tablets.jpg",
      script: "Your Shelf, Your Name",
    },
    sections: [
      {
        eyebrow: "Why Your Own Brand",
        title: "Make Your Store the Brand",
        cards: [
          { icon: Store, title: "Your Store, Your Brand", text: "Products under a name you choose, packed to sit proudly on your shelf." },
          { icon: Package, title: "Packs That Look the Part", text: "World-class packing and printed cartons, never second best.", href: "/your-brand-packaging" },
          { icon: ShieldCheck, title: "Quality You Can Recommend", text: "Every batch tested, so you can recommend your brand with confidence." },
        ],
      },
      {
        eyebrow: "Where to Start",
        title: "Start With Fast-Moving Products",
        intro: "Begin with products your customers buy every day, then add more as your brand grows.",
        image: "/photos/p-softgels.jpg",
        list: ["Pain relief and fever", "Cough and cold", "Antacids and digestive care", "Vitamins and supplements", "Antibiotics", "Allergy care"],
      },
      {
        eyebrow: "How It Works",
        title: "Your Store Brand in Four Steps",
        steps: [
          { title: "Pick your products", text: "The ones your customers ask for most." },
          { title: "Choose a brand name", text: "Your store's name or a new brand." },
          { title: "Approve samples", text: "See the packs and agree the prices." },
          { title: "Stock your shelf", text: "Tested batches delivered to your store." },
        ],
      },
    ],
    cta: { title: "Put your store's name on the shelf", text: "Tell us the products you sell most. We will share options for your own brand." },
  },
  {
    slug: "for-distributors",
    updated,
    seoTitle: "PCD Franchise & Own Brands for Pharma Distributors",
    description:
      "Distributors, stockists and pharma marketing companies can take a PCD franchise or launch their own brands with SRL Global, with steady supply and batch documents.",
    message: audienceMessages.distributor,
    hero: {
      eyebrow: "For Distributors & PCD Companies",
      title: "More Products for Your Area, From One Reliable Factory",
      intro: "Take a PCD franchise or launch your own brands, with steady supply, batch documents and a team you can call.",
      image: "/photos/p-bottles.jpg",
      script: "Grow Your Territory",
    },
    sections: [
      {
        eyebrow: "What You Get",
        title: "A Partner Built for Distributors",
        cards: [
          { icon: Boxes, title: "Wide Product List", text: "2,000+ formulations to fill the gaps in your range.", href: "/products" },
          { icon: Truck, title: "Steady Supply", text: "Orders made, packed and dispatched across India." },
          { icon: FileCheck2, title: "Batch Documents", text: "CoA and batch records with every order." },
          { icon: Tag, title: "Your Own Brands Too", text: "Launch your company's own brands alongside the franchise range.", href: "/third-party-manufacturing" },
          { icon: Phone, title: "One Team to Call", text: "Call or WhatsApp us for orders, samples and pricing." },
          { icon: ShieldCheck, title: "Consistent Quality", text: "Every batch tested and released by our quality team." },
        ],
      },
      {
        eyebrow: "Who We Work With",
        title: "Built for the People Who Move Medicines",
        list: ["Pharma distributors and stockists", "PCD and pharma marketing companies", "Medical representatives starting their own firm", "Institutional suppliers"],
      },
      {
        eyebrow: "How It Works",
        title: "Get Started in Four Steps",
        steps: [
          { title: "Share your area", text: "Your district and the customers you serve." },
          { title: "Pick your products", text: "From our list, under our brands or yours." },
          { title: "Agree price and terms", text: "Samples and pricing for your list." },
          { title: "Start supplying", text: "Stock with invoice and batch documents." },
        ],
      },
    ],
    cta: { title: "Add a reliable range to your business", text: "Tell us your area and the products you need. We will share the list, prices and terms." },
  },
  {
    slug: "quality",
    updated,
    seoTitle: "Quality Control & Testing",
    description:
      "Quality at SRL Global: raw material testing, in-process controls, finished product analysis, stability studies and a Certificate of Analysis with every batch.",
    hero: {
      eyebrow: "Quality",
      title: "Your Name Is on the Pack. Our Quality Is in It.",
      intro: "Every batch is made in controlled areas and checked by our own quality team before it leaves.",
      image: "/photos/qc-lab.jpg",
      script: "Every Batch, Every Time",
    },
    sections: [
      {
        eyebrow: "Our Quality System",
        title: "Quality Built Into Every Stage",
        cards: [
          { icon: Search, title: "Raw Material Testing", text: "Identity, purity and potency checks before use." },
          { icon: Cog, title: "In-Process Controls", text: "Weight, hardness, disintegration and other checks during production." },
          { icon: Microscope, title: "Finished Product Analysis", text: "Full testing against approved specifications." },
          { icon: Thermometer, title: "Stability Studies", text: "Shelf-life confirmation under controlled conditions." },
          { icon: ClipboardList, title: "Documentation", text: "Traceable records for every batch." },
          { icon: BadgeCheck, title: "QA Release", text: "Only approved batches leave our facility." },
        ],
      },
      {
        eyebrow: "Our Facility",
        title: "Clean, Controlled Manufacturing",
        intro: "Your medicines are made, checked and packed in hygienic, controlled areas by trained teams.",
        image: "/photos/clean-corridor.jpg",
        list: [
          "Hygienic, controlled manufacturing areas",
          "Trained production and packing teams",
          "Automated blister and bottle packing lines",
          "Separate quality control and QA departments",
        ],
      },
      {
        eyebrow: "With Every Batch",
        title: "What You Receive With Your Order",
        cards: [
          { icon: FileCheck2, title: "Certificate of Analysis", text: "Test results for the batch you receive." },
          { icon: ClipboardList, title: "Batch Records", text: "Complete manufacturing records for traceability." },
          { icon: FileText, title: "Specifications", text: "Agreed raw material and product specifications." },
        ],
      },
    ],
    cta: { title: "Quality your patients can feel", text: "Ask us about testing and documents for the products you plan to launch." },
  },
  {
    slug: "about",
    updated,
    seoTitle: "About SRL Global",
    description:
      "SRL Global is the PCD franchise and third-party manufacturing side of the SRL group, helping doctors, hospitals, chemists and distributors start their own pharma business.",
    hero: {
      eyebrow: "About Us",
      title: "Saving Lives Globally, One Brand at a Time",
      intro: "SRL Global helps people start their own pharma business, backed by the factory and quality team of the SRL group.",
      image: "/photos/plant.jpg",
      script: "Saving Lives Globally",
    },
    sections: [
      {
        eyebrow: "Who We Are",
        title: "Part of the SRL Group",
        intro:
          "SRL Global is part of the SRL group, the team behind SRL Life. We focus on one thing: helping doctors, hospitals, medical stores, distributors and first-time founders build pharma businesses of their own, through PCD franchise and third-party manufacturing.",
        image: "/photos/qa-department.jpg",
      },
      {
        eyebrow: "Mission & Vision",
        title: "What Drives Us",
        cols: 2,
        cards: [
          { icon: Target, title: "Our Mission", text: "To help every partner launch medicines they are proud of, with the quality patients deserve." },
          { icon: Eye, title: "Our Vision", text: "To be the first partner people think of when they decide to start their own pharma business." },
        ],
      },
      {
        eyebrow: "Our Values",
        title: "The Values We Work By",
        cols: 4,
        cards: [
          { icon: ShieldCheck, title: "Quality First", text: "Every batch tested before it carries your name." },
          { icon: Scale, title: "Honest Dealing", text: "Clear prices, clear terms, no surprises." },
          { icon: Users, title: "Partnership", text: "Your growth is how we measure ours." },
          { icon: HeartPulse, title: "Care for Patients", text: "Behind every pack is a patient who trusts it." },
        ],
      },
    ],
    cta: { title: "Let's build your pharma business together", text: "Tell us about your plans. Our team will guide you from the first step." },
  },
];

export const getPage = (slug: string) => pages.find((p) => p.slug === slug);
