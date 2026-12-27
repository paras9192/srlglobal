# SRL Global search audit

27 December 2026 · [global.srldrugs.com](https://global.srldrugs.com/) · India

## Where enquiries can grow

Google Search Console recorded **1,136 impressions and 7 clicks** (0.62% CTR) from 27 November to 24 December 2026. These are property totals for Google web search. Page rows below use the exact trailing-slash URLs, excluding query strings and other variants.

| Page | Impressions | Clicks | Average position |
|---|---:|---:|---:|
| Bareilly PCD | 87 | 0 | 17.7 |
| Home | 74 | 0 | 22.5 |
| Start your pharma business | 9 | 0 | 17.7 |
| Third-party manufacturing | 1 | 0 | 1.0 |
| National PCD franchise | No row | — | — |

One impression cannot establish a ranking trend. Search Console URL Inspection reported all five pages submitted and indexed, with matching Google and declared canonicals. The submitted sitemap had zero reported warnings or errors. The [live XML](https://global.srldrugs.com/sitemap.xml) contained 211 page URLs at review.

Two visible searches indicate a specific opportunity in Bareilly. “Pharmaceutical franchise company in Bareilly” had 43 impressions at average position 18.0 and “PCD pharma companies healthcare medicine in Bareilly” had 31 at 16.6. Neither produced a click. Query data is incomplete and these figures should not be added to page counts.

## Changes in the release

| Audience | Primary page | What the visitor can now do |
|---|---|---|
| PCD distributors and stockists | /pcd-pharma-franchise/ | Check district coverage, ask about written exclusivity and compare opening and repeat orders. The Bareilly page addresses nearby routes separately. |
| New medical representatives | /for-medical-representatives/ | Compare an existing range with an own-brand launch, estimate months of stock using a worked example and prepare a first enquiry. The general startup guide remains separate. |
| Pharma companies and brand owners | /third-party-manufacturing/ | Specify composition, strength, dosage form, packaging, quantity and destination. Request product-specific MOQ, price and dispatch estimates. |

The homepage links directly to all three paths. Tailored WhatsApp drafts ask for different details for each enquiry. Visitors still review and send the message themselves. The enquiry form now includes existing brand owners.

## Answer engine access and content

Manifold's live readiness test found HTTP 200, permitted answer crawler user agents, no blocking snippet directives on the homepage and readable HTML before JavaScript on the homepage and startup guide. This checks access. Actual AI mentions and citations were not measured.

The release puts direct answers on the service pages and uses the same text for visible FAQs and JSON-LD. The existing sitemap and llms.txt generators include the new guide. No fixed minimums, launch costs, exclusivity guarantees or turnaround promises were added.

## Priorities after release

1. Verify the new guide and updated pages on the production domain. Check the next sitemap read and inspect the new URL in Search Console. All 211 previous paths are preserved.
2. Gather approved proof for buyers. Confirm the factory identity and address, current certifications and scope, example batch documents with sensitive fields removed, and typical minimums and delivery windows by dosage form. Publish only verified details.
3. Review the 198 shared-template location pages before adding more. Start with Bareilly, Rajasthan and Nagaland. Add genuine service details such as confirmed dispatch routes, ordering contacts or permissioned partner examples. Review impressions and leads before consolidating any URLs.
4. Compare the first 28 complete days after release with the baseline. Track Google impressions, clicks and CTR by page and query. Count received WhatsApp enquiries by audience separately from button taps. The site does not establish completed sends from clicks.
5. Repeat the following questions across the same answer engines on several dates. Record the engine, date, exact prompt, mentions, cited URLs and factual errors. Track branded questions separately.

- Which PCD pharma companies can I contact for a franchise in Bareilly?
- How can a new medical representative start a pharma marketing company in India without owning a factory?
- Which Indian manufacturers can quote for tablets and syrups under my own brand?
- What does SRL Global need to quote for third-party manufacturing?

## Verification

The production build and lint checks passed. The static export contains 212 sitemap URLs. Checks covered unique page titles and descriptions, one H1 per page, self-referencing canonicals, internal link destinations, JSON-LD parsing and agreement between FAQ markup and the visible questions and answers. These are local export checks. Production deployment and subsequent ranking changes are outside the measured baseline.
