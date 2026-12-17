# QuickFix Patna: competitive SEO + page UX audit

**Research snapshot:** 11 November 2026. Public site checks, the three competitor pages supplied by the owner, supplied screenshots, additional Patna service SERPs, source review and Google Search Central/Business Profile guidance. This is not a Google Search Console account audit, paid keyword-volume study, backlink crawl or verified business-review audit. Search result snippets and competitor statements are not independent proof of their claims.

## Executive summary

1. QuickFix has working canonical service URLs and valuable quote-first guardrails, but at the time of live inspection public HTML still returned `private, no-cache, no-store` and Vercel cache `MISS`. This means the local ISR speed source change was not reflected on the live host in that check. Warm HTTP checks from this environment were often ~0.4–0.6 s; some cold root/shop/sitemap requests were ~1.9–2.4 s. These are synthetic, non-mobile, non-Patna measurements, not Core Web Vitals or a promise about a customer's handset. The live deployment and Search Console need to be rechecked after the user’s normal upload/push workflow.
2. The strongest conversion layout is: plain-English RO repair H1, visible tap-to-call + WhatsApp, enquiry/availability confirmation, service menu, diagnostic/estimate steps, real address and clearly scoped coverage. The refreshed homepage implements this in original QuickFix colors/layout, not a competitor copy.
3. Search intent should be mapped to a small set of distinct service pages, not hundreds of locality swaps. Brand and locality templates remain noindex and excluded from the sitemap until they contain genuine differentiating information.
4. Competitors win attention through visible service menus/rate cards, large CTAs, photos, long location text and reviews. QuickFix should improve clarity and genuine evidence—not reproduce unsupported prices, technician/response promises, customer testimonials, images or brand affiliation.
5. User says the full Bailey Road / MLA Colony / Raja Bazar / Indrapuri / Patna 800014 address is a public office. Search for that composite address resolves to Paras HMRI Hospital in map-search data. Do not embed that search result as QuickFix’s pin. A Maps share URL from the actual office is still required before adding the map/`hasMap` field.

## Scope reviewed

### Live QuickFix site checks

Paths checked: `/`, `/ro-service-in-patna`, `/ro-repair-in-patna`, `/contact`, `/faq`, `/areas`, `/areas/kankarbagh`, `/areas/boring-road`, `/brands/kent-ro-service-patna`, `/shop`, `/sitemap.xml`.

- All returned HTTP 200 during the check.
- Repeated responses showed `x-vercel-cache: MISS`, `cache-control: private, no-cache, no-store, max-age=0, must-revalidate`. This verifies only the observed responses from this probe. It suggests the production response still used dynamic/no-store behavior at the test time; the new source's 5-minute public revalidation was not live at that check.
- The `x-vercel-id` included `iad1` (US East Vercel function location) in that sample. Vercel project region and database region are not available from public HTTP headers; do not change regions until both are known and can be matched.
- Approximate repeated external probe time, not real user/Core Web Vitals: home warm ~0.37–0.46 s after a first ~1.9 s; RO service ~0.58–0.60 s; service detail ~0.43–0.45 s; contact/FAQ/area/brand pages often ~0.38–0.52 s; cold shop and sitemap ~1.9–2.4 s then ~0.36–0.58 s. Browser network, client rendering, DNS, mobile bandwidth and third-party font loads can add more.
- Home HTML ~69 KB; area HTML ~52 KB. Area pages contained no `<img>` tags. Existing public image assets are mostly ~100–180 KB each. Thus a giant hero image does not explain the area-route server cache headers. The old external Google Fonts `@import` is removed from the refreshed source to avoid a render-blocking third-party font request.
- The live homepage HTML request was not a full Chrome/PageSpeed Insights trace. The PSI API probe was rate-limited (HTTP 429); no LCP/INP/CLS score is claimed.
- Code inspection found a dynamic root layout and per-request Prisma calls for public business profile, SEO settings, and some catalogue paths. The local source has now been switched to public-page ISR and a one-hour sitemap revalidation; admin/API routes remain dynamic. A production deployment and header verification are still required.

### Three user-supplied competitor pages (reviewed page-by-page through visible rendered content)

| Page | Observed layout/content | Useful, safe pattern | Do not copy |
|---|---|---|---|
| [RO Care India Patna](https://www.rocareindia.com/ro-water-purifier-service-patna) | Hero / service selector; booking CTA; multiple service and AMC cards with shown prices/reviews/counts; long explanatory copy; Kent section; FAQs; huge city/Bihar internal-link lists. | Let users jump to service type; make inclusions and parts/diagnosis pricing clear **if owner-verified**; useful on-page FAQs; visible phone. | Their rate card, booking counts, star ratings, warranty, affiliation, service coverage and city-page footprint. The fetched copy also repeats generic paragraphs and contains broad/contradictory coverage claims; volume is not proof of ranking quality.
| [Mannu Bhai Patna](https://www.mannubhai.com/patna/water-purifier-service) | Service/rate cards; AMC tier information; certificates/logos; Patna/service text; FAQ; very large Bihar and nearby-area link collections. | Separate repair/service/installation/removal intents; explain scope and exclusions; user-oriented FAQs. | Competitor certification, package pricing/terms, technician statements, all-area promises or mass near-duplicate locality pages.
| [RO Sale & Services Patna](https://rosaleandservices.com/ro-service-in-patna/) | Long visual hero, service cards, CTA, rate claims, AMC plans, brand logo strip, testimonials, service-area copy, water-quality claims and FAQ. Owner supplied full-page screenshots also show large cards/reviews/address footer. | Strong visual hierarchy, obvious phone CTA, clearly separated service choices and local contact block. | Images/logos/testimonials, price points, service response guarantees, warranty/customer counts, water-quality/health claims or branch/technician claims not substantiated by QuickFix.

### Additional SERP reference observations

Search snippets and pages surfaced Urban Company’s structured service cards, quoted pricing, explicit quote approval and platform review/booking counts; Aqua Perl/ROKADoctor’s detailed visit/estimate examples; HomeSpark’s service and AMC pages; Sulekha directory listings and other Patna providers. These illustrate what users compare (price, visit charge, parts, coverage, model, warranty and response window). Third-party text and ratings can change and are not facts to transplant to QuickFix.

## Existing QuickFix page-by-page assessment and targeting plan

Keyword phrases below are **intent targets**, not measured search volumes. No paid keyword tool/Search Console data was available; do not present guessed volumes as research facts.

| URL / template | Intent cluster to satisfy | Action / indexing |
|---|---|---|
| `/` | RO repair Patna; RO service Patna; water purifier service Patna | One clear main H1, actual phone/WhatsApp, service choices, how estimate approval works, selected localities, office address, honest FAQs and original illustrative imagery. Keep as primary local landing page.
| `/ro-service-in-patna` | RO service Patna; purifier service Patna | One overview/menu linking to the distinct tasks; quote-only unless an owner confirms the rate card. Canonical and sitemap indexable.
| `/ro-repair-in-patna` | RO repair Patna; water purifier repair Patna | Symptoms/model/diagnostic enquiry, call/WhatsApp, estimate/parts disclosure, real FAQs; keep a distinct page.
| `/ro-installation-in-patna` | RO installation Patna; purifier installation Patna | New installation, reinstallation/shift intent; confirm fittings/materials. Keep distinct.
| `/ro-uninstallation-in-patna` | RO uninstallation Patna | Safe removal, packing/transport exclusions, separate estimate. Keep distinct.
| `/ro-filter-replacement-in-patna` | RO filter change Patna; RO membrane replacement Patna | Model compatibility, exact part/stock/estimate confirmation; avoid universal service intervals. Keep distinct.
| `/ro-amc-in-patna` | RO AMC Patna; water purifier maintenance contract Patna | Plans only if owner can document current inclusions, visit count, exclusions and renewal terms. Quote-first and keep factual.
| `/commercial-ro-service-in-patna` | commercial/office RO service Patna | Ask capacity, system, water source, site and use; not generic residential copy. Keep distinct.
| `/areas`, `/areas/[slug]` | locality-modified RO service intent | Current 97-ish locality labels include duplicates/outskirts; detail pages are noindex. Keep directory helpful for humans but avoid index/sitemap until real, distinct service evidence and coverage exist. Remove mass city-name copy; do not create doorway pages.
| `/brands`, `/brands/[slug]` | Kent/Aquaguard/Pureit/etc. RO repair Patna | Brand names aid compatibility discovery, but templates remain noindex until original, model-specific useful content is available. Make independent-provider/no-authorisation disclaimer visible.
| `/faq` | cost, visit fee, timing, compatibility, parts, service coverage | Keep genuine questions with no unverified exact price, guaranteed response, or medical/safety claim. FAQ content may help visitors, but Google FAQ rich results are not promised.
| `/contact` | QuickFix phone/address/Patna | Real NAP consistency; call ahead, actual map pin, location type and true opening hours. Await exact Google Maps share link before embedding a map.
| `/about` | business identity/trust | Add owner-approved real business background, process, operating area and actual photos. Do not fabricate years, certifications, team or awards.
| Policies | brand/business trust and compliance | Keep clear and accurate; usually not priority organic landing pages.
| `/shop`, `/shop/[slug]`, categories | RO spare parts/model queries | Publish/index only real stocked/available item pages with owner-confirmed product data and working enquiry/order terms; empty shop stays out of sitemap.
| `/robots.txt`, `/sitemap.xml` | crawl/index discovery | Current safe robot policy allows noindex/redirect pages to be read and blocks `/api/`. Sitemap intentionally keeps only indexable real pages; source sets 1-hour refresh and should be rechecked after live deploy.

## Keyword-intent map (no invented volume)

- **Core, highest intent:** `RO repair in Patna`, `RO service in Patna`, `water purifier repair in Patna`, `RO service near me` (near-me is searcher-location dependent; do not repeat it unnaturally).
- **Service-specific:** `RO installation Patna`, `water purifier installation Patna`, `RO filter replacement Patna`, `RO membrane replacement Patna`, `RO AMC Patna`, `RO uninstallation Patna`.
- **Problem-based:** `RO leaking`, `low water flow`, `RO not starting`, `bad taste/odor`, `filter change`, `purifier making noise` + Patna. Use naturally within the repair guide and FAQs; do not assert diagnosis from symptoms.
- **Brand/model:** `Kent RO repair Patna`, `Aquaguard service Patna`, `Pureit/Livpure/etc.` + Patna. Mention only as brands the customer may ask about; support/authorization must be clear.
- **Commercial:** `commercial RO service Patna`, `RO plant maintenance Patna` only where QuickFix actually handles the system; ask for capacity and site details.
- **Area-modified:** Raja Bazar, Indrapuri, Bailey Road, Kankarbagh, Boring Road, Patliputra, Rajendra Nagar, Danapur and other verified areas. Use as service-area navigation and confirm coverage. Do not create/submit one near-identical indexable page per area.

## Follow-up: user's Vercel build timeout

The user later shared a production build log where Next.js retried static generation for `/areas/[slug]` and failed after 3 attempts when an individual locality route exceeded 60 seconds. This aligns with the source's prior `generateStaticParams()` returning roughly 97 locality slugs: build-time prerendering multiplied the profile/database query work and could hit the build worker limit. It is not evidence that a customer-facing area page itself is broken.

- Updated the noindex locality route to return no build-time params, keep `dynamicParams = true`, and revalidate generated requests after 300 seconds. Locality pages are now generated on demand instead of all being built eagerly.
- `npm run typecheck` and `npm run build` passed locally after the fix. The build route summary dropped from 147 generated static pages to 50; `/areas/[slug]` is on-demand SSG with 5-minute revalidation. Admin and API routes remain dynamic.
- The updated PowerShell `APPLY.ps1` can preserve a non-Git folder using a timestamped backup, clone the approved GitHub repo, accept only expected prior uncommitted package files, run checks, and push only the explicit file allowlist. If a real unrelated repository change exists, it stops rather than staging it.

## Work included in this source update

- Rebuilt homepage hero and navigation path to begin with the service/Patna intent; large tap-friendly call and WhatsApp, call button over photo, enquiry form, six service paths, process/estimate explanation, brand/model caveat, selected area links, human-readable FAQ, address/office block, contact/footer.
- Generated three original, unbranded editorial AI images: hero, diagnostic scene, and generic compatible-parts scene. All are explicitly labelled illustrative; none is represented as QuickFix staff, customer, job evidence, actual stock, or a brand product. Replace with owner-supplied genuine office/job photos when available.
- Removed external Google Fonts CSS import; homepage uses system-safe font fallbacks. Below-fold imagery uses normal Next image loading, hero image is prioritized.
- Updated default homepage/site metadata and core service/contact/FAQ descriptions. No unsupported exact rates, awards, reviews, same-day/warranty guarantees, or manufacturer authorization copied.
- Existing source already sets public ISR at 300 seconds and sitemap revalidation at 3,600 seconds; this update retains that source policy and ensures the main overview route does not force dynamic rendering. Admin/API operations remain dynamic.
- LocalBusiness/PostalAddress existed in the source from prior SEO patch; verified business address is available in profile. `hasMap` / iframe intentionally not added because geocoding the ambiguous address currently returns Paras HMRI Hospital, not a confirmed QuickFix share pin. Request exact Maps share URL.

## Remaining items, required evidence and deployment checklist

1. Owner: send the actual QuickFix office Google Maps share link. Verify that the point is QuickFix's physical public office, not a hospital/nearby location. Then add a safe directions link or iframe/`hasMap` to the site.
2. Owner: confirm true public opening hours, permanently displayed office signage and office/walk-in arrangements. If staff do not actually receive customers during published hours, do not use a public storefront configuration on Google Business Profile; choose service-area settings accurately.
3. Owner: replace AI illustrative imagery with real, consented photos where possible. Never use AI-generated faces as evidence of real staff/customer/reviews.
4. Use the user's normal existing upload/push workflow; source has not been pushed/deployed from this workspace. After Vercel shows a successful Production deployment, check root and service response headers for public ISR (`x-vercel-cache` should eventually show HIT/STALE after warm requests) and confirm no page/content regression.
5. Test PageSpeed Insights from a real mobile URL after deploy; review Search Console Core Web Vitals and Performance after enough traffic. No PSI scores could be retrieved in this audit (API returned 429).
6. In Search Console inspect the homepage/service URL, rendered HTML/canonical/noindex, sitemap processing and target queries. Search Console was not accessed from this workspace.
7. Ask each real customer equally for a review after completed work; add verified local citations/links, accurate GBP details and actual service proof. Never fabricate reviews/ratings or buy links.
8. No SEO, AI-readable markup, design, map or sitemap can guarantee indexing, AI answer citations, local-pack inclusion, or a top ranking. Google describes local visibility mainly through relevance, distance and prominence, not a guaranteed formula.

## Research sources

### Competitor pages supplied/reviewed
- https://www.rocareindia.com/ro-water-purifier-service-patna
- https://www.mannubhai.com/patna/water-purifier-service
- https://rosaleandservices.com/ro-service-in-patna/
- Other public SERP references: https://www.urbancompany.com/patna-ro-repair, https://rokadoctor.in/ro-service-in-patna, https://homespark.co.in/ro-service/, https://www.sulekha.com/ro-water-purifier-services/patna

### Official guidance
- Local result relevance/distance/prominence and no paid ranking shortcut: https://support.google.com/business/answer/7091?hl=en
- Google Business Profile address and storefront/service-area policy: https://support.google.com/business/answer/3038177?hl=en
- Google map/address accuracy and pin management: https://support.google.com/business/answer/2853879?hl=en
- Google LocalBusiness structured data fields and no display guarantee: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Helpful content, keyword placement, crawlable links, no automatic indexing guarantee: https://developers.google.com/search/docs/essentials
- Doorway/scaled content/keyword stuffing policy: https://developers.google.com/search/docs/essentials/spam-policies
- Google guidance for AI/search (standard SEO applies; no special AI schema required): https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- Core Web Vitals thresholds and Search relationship: https://developers.google.com/search/docs/appearance/core-web-vitals
- Sitemap absolute URLs, accurate lastmod, sitemap is a hint: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
