"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Download, MessageCircle, Plus, Search, X } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { catalog, catalogFile, catalogRows, FORM_ORDER, searchRows, SINGULAR, tokensOf, totalProducts, type CatalogRow } from "@/lib/catalog";

const PAGE = 60;
const fmt = (n: number) => n.toLocaleString("en-IN");

function Highlight({ text, q }: { text: string; q: string }) {
  const toks = tokensOf(q)
    .filter((t) => t.length > 1)
    .sort((a, b) => b.length - a.length);
  if (!toks.length) return <>{text}</>;
  const re = new RegExp(`(${toks.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {text.split(re).map((part, i) =>
        i % 2 ? (
          <mark key={i} className="rounded-sm bg-accent2/40 px-0.5 text-p900">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

const enquiryText = (items: CatalogRow[]) => {
  const list = items
    .slice(0, 25)
    .map((r, i) => `${i + 1}. ${r.comp} (${SINGULAR[r.form] ?? r.form}${r.pack ? `, ${r.pack}` : ""})`)
    .join("\n");
  const more = items.length > 25 ? `\n…and ${items.length - 25} more` : "";
  return `*Product Enquiry — SRL Global*\n\nHello SRL Global, I am interested in these products for PCD franchise / my own brand. Please share price and details for:\n${list}${more}\n\nThank you.`;
};

/** Searchable list of every formulation, with a multi-product WhatsApp enquiry. */
export function ProductCatalog() {
  const [ci, setCi] = useState(-1);
  const [form, setForm] = useState("All");
  const [input, setInput] = useState("");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState(PAGE);
  const [picked, setPicked] = useState<Map<number, CatalogRow>>(new Map());
  const ref = useRef<HTMLDivElement>(null);

  // Deep links: /products?q=paracetamol or /products?pcat=3
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const pre = p.get("q");
    const pcat = Number(p.get("pcat"));
    if (!pre && !p.has("pcat")) return;
    const t = setTimeout(() => {
      if (pre) {
        setInput(pre);
        setQ(pre);
      }
      if (p.has("pcat") && catalog.categories[pcat]) setCi(pcat);
      ref.current?.scrollIntoView({ behavior: "smooth" });
    }, 300);
    return () => clearTimeout(t);
  }, []);

  // Debounce typing.
  useEffect(() => {
    const t = setTimeout(() => {
      setQ(input);
      setShown(PAGE);
    }, 140);
    return () => clearTimeout(t);
  }, [input]);

  const base = useMemo(() => searchRows(catalogRows, q, ci), [q, ci]);
  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    base.forEach((r) => (c[r.form] = (c[r.form] ?? 0) + 1));
    return c;
  }, [base]);
  const activeForm = form !== "All" && !counts[form] ? "All" : form;
  const res = activeForm === "All" ? base : base.filter((r) => r.form === activeForm);
  const slice = res.slice(0, shown);
  const left = res.length - slice.length;
  const grouped = !q; // group by category (all) or by dosage form (one category)

  const selectCat = (i: number) => {
    setCi(i);
    setForm("All");
    setShown(PAGE);
  };
  const toggle = (r: CatalogRow) =>
    setPicked((m) => {
      const next = new Map(m);
      if (next.has(r.id)) next.delete(r.id);
      else next.set(r.id, r);
      return next;
    });

  let lastGroup: string | null = null;

  return (
    <div ref={ref} className="scroll-mt-24">
      <div className="grid gap-6 lg:grid-cols-[280px_1fr] lg:gap-8">
        {/* Category sidebar (desktop) */}
        <aside aria-label="Categories" className="hidden lg:block">
          <div className="sticky top-24 overflow-hidden rounded-2xl border border-line bg-white">
            <div className="border-b border-line px-5 py-4 text-xs font-extrabold uppercase tracking-[0.1em] text-accent">Categories</div>
            <ul className="max-h-[70vh] overflow-y-auto p-2">
              {[{ name: "All Categories", count: totalProducts }, ...catalog.categories].map((c, i) => {
                const idx = i - 1;
                const on = idx === ci;
                return (
                  <li key={c.name}>
                    <button
                      type="button"
                      onClick={() => selectCat(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-[0.86rem] font-semibold transition ${
                        on ? "bg-p800 text-white" : "text-ink hover:bg-p50 hover:text-p800"
                      }`}
                    >
                      {c.name}
                      <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-bold ${on ? "bg-white/15 text-accent2" : "bg-p100 text-p700"}`}>
                        {fmt(c.count)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <div className="min-w-0">
          {/* Search + category select */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="relative flex flex-1 items-center">
              <Search className="pointer-events-none absolute left-4 h-5 w-5 text-muted" />
              <span className="sr-only">Search products</span>
              <input
                type="search"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Search composition, e.g. Paracetamol, Vitamin D3, Pantoprazole"
                autoComplete="off"
                className="w-full rounded-full border border-line bg-white py-3.5 pl-12 pr-12 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15 [&::-webkit-search-cancel-button]:hidden"
              />
              {input && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setInput("")}
                  className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-full bg-p50 text-p800 hover:bg-p100"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </label>
            <label className="lg:hidden">
              <span className="sr-only">Category</span>
              <select
                value={ci}
                onChange={(e) => selectCat(Number(e.target.value))}
                className="w-full rounded-full border border-line bg-white px-5 py-3.5 text-sm font-semibold text-p800 outline-none focus:border-accent sm:w-64"
              >
                <option value={-1}>All Categories ({fmt(totalProducts)})</option>
                {catalog.categories.map((c, i) => (
                  <option key={c.name} value={i}>
                    {c.name} ({c.count})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Dosage form tabs */}
          <div role="tablist" aria-label="Dosage form" className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {["All", ...FORM_ORDER].map((f) => {
              const n = f === "All" ? base.length : counts[f];
              if (!n && f !== "All") return null;
              const on = activeForm === f;
              return (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setForm(f);
                    setShown(PAGE);
                  }}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-[0.82rem] font-bold transition ${
                    on ? "border-p800 bg-p800 text-white" : "border-line bg-white text-p800 hover:border-p700"
                  }`}
                >
                  {f}
                  <small className={`text-xs ${on ? "text-accent2" : "text-muted"}`}>{fmt(n ?? 0)}</small>
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-muted" aria-live="polite">
            {res.length > 0 && (
              <>
                Showing <b className="text-p900">{fmt(slice.length)}</b> of <b className="text-p900">{fmt(res.length)}</b> products in{" "}
                {ci < 0 ? "all categories" : catalog.categories[ci].name}
                {q && <> for “{q}”</>}
              </>
            )}
          </p>

          {/* Rows */}
          <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-white">
            {res.length === 0 ? (
              <div className="px-6 py-14 text-center text-sm text-muted">
                <b className="mb-1 block text-base text-p900">No products match “{q}”.</b>
                Try a shorter word (e.g. “Pantoprazole” instead of the full composition), or{" "}
                <a href={whatsappLink(`Hello SRL Global, can you make this product for me: ${q}?`)} target="_blank" rel="noopener" className="font-bold text-accent underline">
                  ask us on WhatsApp
                </a>{" "}
                — we also make custom compositions.
              </div>
            ) : (
              slice.map((r) => {
                const g = grouped ? (ci < 0 ? r.cat : r.form) : null;
                const header = g && g !== lastGroup ? g : null;
                if (header) lastGroup = header;
                const on = picked.has(r.id);
                return (
                  <div key={r.id}>
                    {header && (
                      <div className="border-b border-line bg-p50 px-5 py-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.1em] text-accent">{header}</div>
                    )}
                    <div className={`flex items-center gap-3 border-b border-line/70 px-5 py-3.5 transition last:border-0 sm:gap-5 ${on ? "bg-accent/[0.07]" : "hover:bg-p50/60"}`}>
                      <div className="min-w-0 flex-1">
                        <b className="block text-[0.88rem] font-semibold leading-snug text-ink">
                          <Highlight text={r.comp} q={q} />
                        </b>
                        {ci < 0 && !grouped && <small className="mt-0.5 block text-xs text-muted">{r.cat}</small>}
                      </div>
                      <div className="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex">
                        <span className="rounded-full bg-p100 px-2.5 py-1 text-xs font-bold text-p700">{SINGULAR[r.form] ?? r.form}</span>
                        {r.pack && <span className="rounded-full border border-line px-2.5 py-1 text-xs font-semibold text-muted">{r.pack}</span>}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggle(r)}
                        aria-pressed={on}
                        aria-label={`${on ? "Remove" : "Add"} ${r.comp} ${on ? "from" : "to"} enquiry`}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${
                          on ? "border-accent bg-accent text-white" : "border-line text-p800 hover:border-p800 hover:bg-p800 hover:text-white"
                        }`}
                      >
                        {on ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {left > 0 && (
            <div className="mt-6 text-center">
              <button type="button" onClick={() => setShown((s) => s + PAGE)} className="btn btn-outline btn-sm">
                Show {Math.min(PAGE, left)} more ({fmt(left)} remaining)
              </button>
            </div>
          )}

          <p className="mt-6 text-center text-sm text-muted">
            Prefer a spreadsheet?{" "}
            <a href={catalogFile} download className="inline-flex items-center gap-1 py-2 font-bold text-accent underline">
              <Download className="h-4 w-4" /> Download the full catalogue (Excel)
            </a>
          </p>
        </div>
      </div>

      {/* Enquiry bar */}
      <div
        aria-live="polite"
        className={`fixed inset-x-0 bottom-24 z-40 md:bottom-5 mx-auto flex w-[min(560px,calc(100%-32px))] items-center gap-3 rounded-full bg-p900 py-2 pl-5 pr-2 text-white shadow-2xl transition duration-500 ${
          picked.size ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <span className="flex-1 text-sm">
          <b className="text-accent2">{picked.size}</b> product{picked.size === 1 ? "" : "s"} selected
        </span>
        <button type="button" onClick={() => setPicked(new Map())} className="px-2 py-2 text-sm font-semibold text-white/70 hover:text-white">
          Clear
        </button>
        <a href={whatsappLink(enquiryText([...picked.values()]))} target="_blank" rel="noopener" className="btn btn-sm bg-accent text-white">
          <MessageCircle className="h-4 w-4" /> Send Enquiry
        </a>
      </div>
    </div>
  );
}
