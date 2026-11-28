import data from "@/content/catalog.json";

export type CatalogGroup = { form: string; cols: string[]; items: string[][] };
export type CatalogCategory = { name: string; count: number; groups: CatalogGroup[] };
export type CatalogRow = { id: number; ci: number; cat: string; form: string; comp: string; pack: string; n: string };

export const catalog = data as { categories: CatalogCategory[] };

export const catalogFile = "/SRL-Global-Product-List.xlsx";

export const FORM_ORDER = ["Tablets", "Capsules", "Syrups", "Dry Syrups", "Sachets", "Injections"];
export const SINGULAR: Record<string, string> = {
  Tablets: "Tablet",
  Capsules: "Capsule",
  Syrups: "Syrup",
  "Dry Syrups": "Dry Syrup",
  Sachets: "Sachet",
  Injections: "Injection",
};

/** Lower-case and glue numbers to units so "500 mg" matches "500mg". */
export const normalize = (t: string) =>
  t
    .toLowerCase()
    .replace(/(\d)\s+(mg|mcg|ml|gm|g|iu|i\.u\.|%|million)/g, "$1$2")
    .replace(/[()[\],]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const tokensOf = (q: string) => normalize(q).split(/[\s+/]+/).filter(Boolean);

export const catalogRows: CatalogRow[] = catalog.categories.flatMap((c, ci) =>
  c.groups.flatMap((g) => g.items.map((it) => ({ ci, cat: c.name, form: g.form, comp: it[0], pack: it.slice(1).filter((x) => x && x !== "—").join(" · ") }))),
).map((r, id) => ({ ...r, id, n: normalize(r.comp) }));

export const totalProducts = catalogRows.length;

export function searchRows(rows: CatalogRow[], q: string, ci = -1, form = "All") {
  const toks = tokensOf(q);
  const out = rows.filter((r) => (ci < 0 || r.ci === ci) && (form === "All" || r.form === form) && toks.every((t) => r.n.includes(t)));
  if (!toks.length) return out;
  const first = toks[0];
  return out.sort((a, b) => Number(b.n.startsWith(first)) - Number(a.n.startsWith(first)) || a.comp.length - b.comp.length);
}
