export const site = {
  name: "SRL Global",
  legalName: "SRL Global",
  tagline: "Saving Lives Globally",
  // Used only for absolute URLs in SEO tags (canonical, sitemap, JSON-LD, social previews).
  // TODO: confirm the domain. Set NEXT_PUBLIC_SITE_URL on the host to override.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://global.srldrugs.com").replace(/\/$/, ""),
  description:
    "Explore PCD pharma franchises in India or get medicines made under your brand. SRL Global works with medical representatives, distributors and pharma companies.",
  // Same sales line as SRL Life until SRL Global gets its own number.
  phone: "+91 94561 45087",
  phoneHref: "tel:+919456145087",
  whatsappNumber: "919456145087",
  // Published in schema only once filled in.
  email: "",
  address: { street: "", city: "", region: "", postalCode: "", country: "IN" },
  sameAs: [] as string[],
  verification: { google: "", bing: "" },
  /** SRL Life, the group's own-brand site. */
  sisterSite: { name: "SRL Life", url: "https://srldrugs.com" },
};

export const whatsappLink = (text = "Hello SRL Global, I want to start my own pharma business. Please share the details.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

/** One pre-filled WhatsApp message per audience, so the team knows who is writing before they reply. */
export const audienceMessages = {
  doctor: "Hello SRL Global, I am a doctor and I want to launch my own brand of medicines.",
  hospital: "Hello SRL Global, we want our own brand range for our hospital pharmacy.",
  store: "Hello SRL Global, I run a medical store and want to start my own brand.",
  distributor: "Hello SRL Global, I am a distributor and I am interested in your PCD franchise.",
  mr: "Hello SRL Global, I am a medical representative starting a pharma company. Please help me compare PCD and own-brand costs. My district and preferred products are: ",
  founder: "Hello SRL Global, I want to start my own pharma company. Please guide me.",
  pcd: "Hello SRL Global, Please check PCD franchise availability, minimum order and prices for my district. My district and preferred products are: ",
  thirdParty: "Hello SRL Global, Please quote for third-party manufacturing under my brand, including MOQ, packing and dispatch time. Composition, strength, dosage form, pack size, quantity and destination: ",
  packing: "Hello SRL Global, I would like to see packing options and samples for my own brand.",
} as const;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Start Your Business", href: "/start-your-pharma-business" },
  { label: "PCD Franchise", href: "/pcd-pharma-franchise" },
  { label: "Third-Party Manufacturing", href: "/third-party-manufacturing" },
  {
    label: "Who We Serve",
    href: "/#who-we-serve",
    children: [
      { label: "Medical Representatives", href: "/for-medical-representatives" },
      { label: "Doctors & Clinics", href: "/for-doctors" },
      { label: "Hospitals & Nursing Homes", href: "/for-hospitals" },
      { label: "Medical Stores & Chemists", href: "/for-medical-stores" },
      { label: "Distributors & PCD Companies", href: "/for-distributors" },
    ],
  },
  { label: "Packing", href: "/your-brand-packaging" },
  { label: "Quality", href: "/quality" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = [
  { label: "Start Your Pharma Business", href: "/start-your-pharma-business" },
  { label: "PCD Pharma Franchise", href: "/pcd-pharma-franchise" },
  { label: "Third-Party Manufacturing", href: "/third-party-manufacturing" },
  { label: "Your Brand & Packing", href: "/your-brand-packaging" },
  { label: "For Medical Representatives", href: "/for-medical-representatives" },
  { label: "For Doctors", href: "/for-doctors" },
  { label: "For Hospitals", href: "/for-hospitals" },
  { label: "For Medical Stores", href: "/for-medical-stores" },
  { label: "For Distributors", href: "/for-distributors" },
  { label: "PCD Franchise in Moradabad", href: "/pcd-pharma-franchise/moradabad" },
  { label: "PCD Franchise by State", href: "/pcd-pharma-franchise#states" },
  { label: "Products", href: "/products" },
  { label: "Quality", href: "/quality" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** "I am a…" options on the enquiry form. */
export const roleOptions = [
  "Pharma Company / Brand Owner",
  "Doctor / Clinic",
  "Hospital / Nursing Home",
  "Medical Store / Chemist",
  "Distributor / PCD Company",
  "Medical Representative",
  "Starting a new pharma company",
  "Other",
];

/** "Interested in" options on the enquiry form. */
export const interestOptions = ["PCD Pharma Franchise", "Third-Party Manufacturing (own brand)", "Both / Not sure yet"];
