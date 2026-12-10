# Resolute Website Upgrade – Scoping Document

**Prepared for:** Jake | **Prepared by:** Max
**Goal:** Evolve the Resolute site from a high-level overview into a granular, SkyFront-style breakdown. The existing design stays. The structure and content inside it are upgraded.
**Scope:** 10–20 hours. Ongoing changes are \$50/hr. We invoice 5 hours upfront through Stripe and then track hours.

---

## 1. Site Map at a Glance

| Route | Status | Summary of change |
|---|---|---|
| `/` | Upgrade | Rewrite the hero, add a Group 3 explainer, a custom-payload section, product and solution teasers, and a team strip |
| `/offerings` | Replace | Redirect to `/products`; content moves into the Products section |
| `/services` | Upgrade or merge | Fold into `/solutions` and `/products`, with a redirect |
| `/about` | Upgrade | Add the real team, credentials, company story and Organization schema |
| `/safety` | Light upgrade | Add a spec-style structure, links to products and solutions |
| `/gallery` | Light upgrade | Remove VTOL, add captions and alt text, link to products |
| `/contact` | Light upgrade | Add a "Request a custom payload integration" option and form routing |
| `/news` and `/news/*` | Light upgrade | Add author and date metadata, plus internal links to products and solutions |
| `/products` | **New** | Products index |
| `/products/resolute-eagle` | **New** | Drone spec page |
| `/products/payloads` and `/products/payloads/[slug]` | **New** | Payload index and detail pages |
| `/products/accessories` and `/products/accessories/[slug]` | **New** | Accessories index and detail pages |
| `/solutions` and `/solutions/[slug]` | **New** | Use-case index and pages |
| `/team` (optional) or a section on `/about` | **New** | Team grid and bios |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | **New** | Search and AI discovery files |

**Global rule:** Remove every VTOL mention (layout metadata, about, footer, gallery, offerings and structured data) until the client says it's complete. The site shows the standard fixed-wing Resolute Eagle only.

---

## 2. Existing Pages – How Each Is Upgraded

### `/` Home
- Keep the current design and sections.
- Sharpen the hero around the Resolute Eagle and its tactical air layer positioning.
- **New section – Group 3 classification:** explain the FAA/military Group 3 class (about 56 lbs to about 1,300 lbs) and why it matters.
- **New section – Custom payload integration:** state that we integrate customer-requested payloads, with a CTA.
- **New teaser blocks** linking to Products (drone, payloads, accessories) and Solutions.
- **Team strip** with 3–4 real faces linking to `/about`.
- Recent news stays.

### `/offerings`
- Its content is broken out into the Products section.
- Add a 301 redirect to `/products`.
- Strip the VTOL content.

### `/services`
- Its use cases move into `/solutions/[slug]` pages.
- Add a 301 redirect to `/solutions`, or keep it as a short overview that links to the solution pages.

### `/about`
- Keep the company story and design.
- **Add a Team section with real people:** photo, name, title, a short bio, credentials and LinkedIn. This feeds Google E-E-A-T and AI SEO signals.
- Add Organization and Person schema.
- Remove the VTOL mention.

### `/safety`
- Restructure into short, scannable blocks: compliance, operating procedures, FAA and military context.
- Link to the drone spec page and the relevant solutions.

### `/gallery`
- Keep the grid.
- Add captions and descriptive alt text, and tag the images by use case.
- Link each image group to its solution page.
- Remove the VTOL mention.

### `/contact`
- Keep the form and design.
- Add an inquiry type dropdown (general, quote, custom payload integration, partnership).
- Add a short line on custom integration.

### `/news` and `/news/*` (about 17 articles)
- Keep the articles as they are.
- Add author and date consistently, and `NewsArticle` schema.
- Add "Related product" and "Related solution" links at the bottom of each article.
- Check each for VTOL mentions.

---

## 3. New Pages

### Products
**`/products`:** index page with three sections (Drone, Payloads, Accessories) and quick-spec highlights.

**`/products/resolute-eagle`:** drone spec page.
- Spec table: max range, flight hours (endurance), weight class, MTOW, payload capacity, service ceiling, cruise speed, launch and recovery.
- Group 3 badge and explainer.
- Downloads: the existing spec PDF and the capabilities sheet.
- Flight clips and a photo gallery.
- Links to compatible payloads and accessories.
- Product schema.

**`/products/payloads`:** index of payloads.
**`/products/payloads/[slug]`:** one page per payload (Silvis, Trillium, TASE400, others as confirmed). Each page has an overview, key specs, a compatible-missions list and an inquiry CTA.
- Customization banner on the index: "Don't see your payload? We integrate customer-requested payloads."

**`/products/accessories`:** index of accessories.
**`/products/accessories/[slug]`:** ground control station, Dell Rugged, UXV Technologies equivalents and others. Each has a description, specs and compatibility.

### Solutions
**`/solutions`:** use-case index.

**`/solutions/[slug]`:** one page per use case. These pages are built to drive organic search and AI discovery (ChatGPT, Gemini).
- Launch pages: Maritime Domain Awareness, Long-Range ISR, Border Protection, Force Protection, Anti-Piracy, Firefighting, Search and Rescue and Pattern of Life Recognition.
- Template: summary, the problem, how Resolute solves it, recommended payloads and accessories, proof (news and demos), an FAQ and a CTA.
- Plain-language answers high on the page, FAQ schema and internal links.

### Team
- A `/team` page (or a section of `/about`) with the team grid and individual bios.

### Technical and SEO
- `sitemap.xml`, `robots.txt` and `llms.txt`.
- Unique title and meta for every page.
- Structured data: Organization, Person, Product, FAQ and NewsArticle.

---

## 4. Navigation and Footer

- The new nav is Home, Products (Drone, Payloads, Accessories), Solutions, News, About, Contact.
- The footer links to the main Products and Solutions pages.
- Remove VTOL from the footer.

---

## 5. Analytics

- **Google Analytics 4:** confirm whether it's already installed, then confirm access for Jake.
- **Microsoft Clarity:** not installed; add it.

---

## 6. Timeline and Hours

| Phase | Hrs |
|---|---|
| Cleanup and foundation (VTOL removal, content structure) | 1–2 |
| Products | 3–5 |
| Solutions | 3–5 |
| Customization and Group 3 messaging | 1 |
| Team / About | 1–2 |
| Analytics | 1 |
| QA and launch | 1 |
| **Total** | **11–17** |

---

## 7. What We Need from Jake

1. Resolute Eagle specs: range, endurance, weights, payload capacity, ceiling and speed.
2. Payload and accessory lists, with model names, specs and photos, and which ones are OK to publish.
3. Team members: names, titles, photos, bios, LinkedIn links and permission to publish.
4. Group 3 wording to confirm (the official class is over 55 lbs up to 1,320 lbs).
5. Priority order for the Solutions pages.
6. GA4 access.

---

## 8. Next Phase – XRDI Site (Out of Scope Here)

- The current site doesn't clearly explain what they do.
- Focus on 4 primary engine sizes as the core capability.
- Briefly note that the remaining engine IP exists but isn't productized yet.
- Full scoping happens after the Resolute upgrade is complete.
