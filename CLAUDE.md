@AGENTS.md

# SRL Global website

PCD pharma franchise and third-party (own brand) manufacturing site for the SRL group. Sister site: SRL Life (`~/Sites/srl-life`, srldrugs.com). Same stack and conventions: Next.js static export (`output: "export"`), Tailwind 4, deployed as `out/` (`npm run zip` builds `srlglobal-site.zip`).

## Message and audience
- One message: **start your own pharma business with SRL Global**, your brand, world-class quality and packing.
- Audiences: doctors, hospitals/nursing homes, medical stores/chemists, distributors/PCD companies, first-time founders (MRs, pharmacists).

## Rules
- **WhatsApp first.** Every CTA uses `whatsappLink(text)` (`src/lib/site.ts`) with a pre-filled message; per-audience messages live in `audienceMessages`. The enquiry form opens WhatsApp, nothing is emailed.
- **No unconfirmed claims.** Don't write certifications (GMP, WHO-GMP, ISO), monopoly rights, MOQ, investment amounts, promo kits, lead times or licence help until SRL confirms them.
- **Real photos only**, no cartoons or illustrations. Photos, pack shots and the packing-line video are copied from SRL Life (`public/photos`, `public/packs`, `public/videos`). Don't use `srl-team-floor.jpg` (selfie).
- Logo: the mark (`logo-mark*.png`) is shared with SRL Life; the "srl inc · Saving Lives Globally" wordmark (`logo-text*.png`) was cut from the logo the owner sent on WhatsApp. Replace with the original file when it arrives.
- Palette in `src/app/globals.css`: navy `p900` + turquoise accent (`accent` #159c96 for text/buttons, `turq` #2ec4bd for decoration).

## Structure
- Content pages (`/start-your-pharma-business`, `/pcd-pharma-franchise`, `/third-party-manufacturing`, `/your-brand-packaging`, `/for-doctors`, `/for-hospitals`, `/for-medical-stores`, `/for-distributors`, `/quality`, `/about`) are data in `src/content/pages.tsx`, rendered by `src/app/[slug]/page.tsx`; per-page FAQs in `src/content/faqs.ts` (`pageFaqs`). New page = new entry there; sitemap, llms.txt and the header's dark-hero list pick it up automatically.
- `/products` reuses SRL Life's catalogue (`src/content/catalog.json`, 2,036 formulations, `ProductCatalog` with multi-product WhatsApp enquiry). `/contact` has the enquiry form.
- `.reveal` sections only start hidden when the `js` class is on `<html>` (inline script in `layout.tsx`), so content shows even if JavaScript fails.

## Status (2026-11-27)
- All 13 pages built; every nav/footer link works. Checked with a link crawl and a Playwright click-through (desktop + 390px phone: nav, dropdown, mobile menu, chat, form → WhatsApp, product search/enquiry, FAQs, downloads).
- Deploys to https://global.srldrugs.com (subdomain in SRL Life's Hostinger account) via `.github/workflows/deploy.yml` on every push to `main`; repo github.com/paras9192/srlglobal.
- Location pages (2026-11-29): 198 pages at `/pcd-pharma-franchise/<place>/`, built by `src/app/[slug]/[place]/page.tsx` from `src/content/locations.ts` (36 states/UTs, major cities, and 27 towns within 100 km of Moradabad, with distances worked out from coordinates) via `src/content/locationPages.ts`. A state with fewer than two cities gets no city pages. Keep the city list to places that matter (doorway-page risk). The franchise page links to all of them; sitemap, llms.txt and the header pick them up. "SRL group's sales team is based in Moradabad" comes from SRL Life's site; confirm it holds for SRL Global, and add the address to `site.address` when there is one.
- Not built yet (planned, not linked anywhere): /faqs, /blogs.
- Open questions for the owner: site name (SRL Global vs SRL Inc), separate WhatsApp number or SRL Life's, original logo file, OK to reuse SRL Life photos and catalogue, which claims are true.
