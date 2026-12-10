# Resolute Website Upgrade – Plan

**Goal:** Evolve the Resolute site from a high-level overview into a granular, SkyFront-style breakdown, keeping the existing design (Next.js 14 / Tailwind / framer-motion). Upgrade structure and content only.

**Budget:** 10–20 hrs. Invoice 5 hrs upfront, then track hourly. Ongoing changes are $50/hr. Payment via Stripe, and Jake pays on receipt.

## Current State (from repo audit)
- Routes: `/`, `/about`, `/offerings`, `/services`, `/safety`, `/gallery`, `/contact`, `/news/*` (about 17 articles). The nav is built from a plain list of labels.
- **VTOL is still mentioned** in `app/layout.tsx`, `app/about/page.tsx`, `app/components/Footer.tsx`, `app/gallery/page.tsx` and `app/offerings/page.tsx`. It must be removed, and the news articles should be checked as well.
- **No GA4 or Clarity** found in `app/layout.tsx`. Confirm with Jake whether GA4 is installed some other way.
- Leftover concrete-coatings scaffolding to clean up or ignore: `package.json` name and description, `README.md`, `views/*.ejs`, `*_backup.tsx` files, `notes`.
- Assets already in `public/`: Resolute Eagle spec and capability PDFs, OV-1, data sheet, flight clips and stock imagery.

## Open Questions (blockers for content)
1. Spec values for the Resolute Eagle: max range, endurance, MTOW and weight class, payload capacity, ceiling, speed, launch/recovery. Can these come from the existing spec PDFs?
2. The payload list and details: Silvis, Trillium, TASE400, others? Which are confirmed for public listing?
3. Accessories: GCS, Dell Rugged, UXV Technologies equivalents. Do we have model names and photos?
4. Team members: names, photos, bios and credentials, LinkedIn links, and permission to publish.
5. Group 3 wording: FAA/DoD Group 3 is under 1,320 lbs, over 55 lbs and under 250 knots. The client said "56 lbs to ~1,300 lbs", so confirm which phrasing to use.
6. Which Solutions pages to launch first, and what proof (news articles, demos) backs each?
7. Is the Stripe account set up, and what are Jake's billing details?

## Phases

### Phase 0 – Admin and kickoff (Max, by tomorrow afternoon)
- [ ] Write the scoping Google Doc from this plan and share it with Jake.
- [ ] Send the Stripe invoice for 5 hrs at $50 (\$250).
- [ ] Confirm GA4 access for Jake.

### Phase 1 – Cleanup and foundation (about 1–2 hrs)
- [ ] Remove all VTOL references: layout metadata, about, footer, gallery and offerings. Check news pages and JSON-LD in `lib/schema.ts`.
- [ ] Rename the package and README, and delete the stale concrete-coatings files (`views/`, `*_backup.tsx`).
- [ ] Add a shared data layer, `lib/products.ts`, `lib/payloads.ts`, `lib/accessories.ts` and `lib/solutions.ts`, so pages are generated from structured content.
- [ ] Add reusable components that match the existing design: spec table, product card, payload card, CTA band.

### Phase 2 – Products section (about 3–5 hrs)
- [ ] `/products` is the index, with three tabs or sections.
- [ ] `/products/resolute-eagle` is the drone spec page: max range, flight hours, weight class, payload capacity, ceiling, speed, launch/recovery and spec PDF download.
- [ ] `/products/payloads` and `/products/payloads/[slug]` cover Silvis, Trillium and others (TASE400, MPU5, Pleo SATCOM, as confirmed).
- [ ] `/products/accessories` and `/products/accessories/[slug]` cover the ground control station, Dell Rugged and UXV Technologies equivalents.
- [ ] Update nav and footer. Redirect or replace `/offerings`.

### Phase 3 – Solutions section (about 3–5 hrs)
- [ ] `/solutions` is the index, with `/solutions/[slug]` use-case pages.
- [ ] Launch pages: maritime domain awareness, long-range ISR, plus the existing use cases (border protection, force protection, anti-piracy, firefighting, search and rescue, pattern of life).
- [ ] Page template: problem, how Resolute Eagle solves it, recommended payloads, a related news link, an FAQ and a CTA.
- [ ] SEO and AI-discovery work: unique titles and meta, FAQ and Product JSON-LD, `sitemap.xml`, `robots.txt`, clean semantic headings, plain-language summaries near the top of each page, and an `llms.txt`.
- [ ] Internal linking among solutions, products and news.

### Phase 4 – Messaging: customization and Group 3 (about 1 hr)
- [ ] Add a "Custom payload integration" section to the home page and product pages, plus a CTA to contact.
- [ ] Add a Group 3 classification explainer on the home page and the drone spec page (wording to be confirmed).

### Phase 5 – Team / About (about 1–2 hrs)
- [ ] Add a team grid and bio pages with real photos, credentials and LinkedIn links, using `Person` schema.
- [ ] Add `Organization` schema with `sameAs` links, and tie the news articles to named authors where appropriate.

### Phase 6 – Analytics (about 1 hr)
- [ ] Add GA4 through `next/script` using an env var for the measurement ID, once we confirm it isn't already installed. Give Jake access.
- [ ] Add Microsoft Clarity the same way, with an env var for the project ID.
- [ ] Add a cookie and privacy note if needed. Verify events in production.

### Phase 7 – QA and launch (about 1 hr)
- [ ] Run `npm run build` and `npm run lint`. Check responsive layouts and the Lighthouse SEO score.
- [ ] Grep for VTOL one more time. Check for broken links.
- [ ] Deploy, and submit the sitemap to Search Console.

## Hours Estimate
| Phase | Hrs |
|---|---|
| 1 Cleanup/foundation | 1–2 |
| 2 Products | 3–5 |
| 3 Solutions | 3–5 |
| 4 Messaging | 1 |
| 5 Team | 1–2 |
| 6 Analytics | 1 |
| 7 QA/launch | 1 |
| **Total** | **11–17** (within the 10–20 hr scope) |

## Out of Scope / Next Phase – XRDI Site
- It currently has no clear message about what they do.
- Focus on 4 primary engine sizes as the core capability. Mention briefly that the remaining engine IP exists but isn't productized yet.
- Full scoping happens after the Resolute upgrade is complete.

## Guardrails
- Keep the existing look and feel. Don't redesign.
- No VTOL mentions anywhere until the client says it's complete.
- Don't publish specs, names or photos that haven't been confirmed.
