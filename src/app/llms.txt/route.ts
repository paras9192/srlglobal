import { pages } from "@/content/pages";
import { localCities, locationPath, states } from "@/content/locations";
import { homeFaqs } from "@/content/faqs";
import { site } from "@/lib/site";
import { totalProducts } from "@/lib/catalog";

export const dynamic = "force-static";

/** Plain-text summary of the site for AI assistants (llmstxt.org). */
export function GET() {
  const link = (path: string, title: string, about: string) => `- [${title}](${site.url}${path}/): ${about}`;
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} ("${site.tagline}") is part of the SRL group, alongside ${site.sisterSite.name} (${site.sisterSite.url}). It offers PCD pharma franchise and third-party manufacturing of medicines under the partner's own brand, for medical representatives, pharma companies, doctors, hospitals, medical stores, distributors and first-time founders in India. The product list has ${totalProducts.toLocaleString("en-IN")}+ formulations. Contact: phone and WhatsApp ${site.phone}.`,
    "",
    "## Pages",
    link("", "Home", "Start your own pharma business: services, audiences, packing, steps and enquiry form."),
    ...pages.map((p) => link(`/${p.slug}`, p.seoTitle, p.description)),
    link("/products", "Product List", "Searchable list of formulations by category and dosage form."),
    link("/contact", "Contact", `Call or WhatsApp ${site.phone}, or the enquiry form.`),
    "",
    "## PCD franchise by location",
    link(locationPath("moradabad"), "PCD Pharma Franchise in Moradabad", `Moradabad, where the SRL group's sales team is based, and towns within 100 km: ${localCities.map((x) => x.name).join(", ")}.`),
    ...states.map((s) => link(locationPath(s.slug), `PCD Pharma Franchise in ${s.name}`, `PCD franchise and own-brand manufacturing in ${s.name}${s.cities.length >= 2 ? `, with pages for ${s.cities.length} of its cities` : ""}.`)),
    "",
    "## FAQ",
    ...homeFaqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
