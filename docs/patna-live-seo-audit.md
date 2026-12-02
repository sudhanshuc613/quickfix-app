# QuickFix Patna — live SEO and competitor audit

## Scope and limits

Reviewed the live QuickFix domain `https://www.quickfixro.app`, the provided Google result screenshots for “RO service near me”, and the public pages/robots/sitemaps available from the named competitors. This is a technical/content snapshot, not Google Search Console access, a full backlink crawl, a rank-tracking study, or proof of a competitor's business claims. Search results vary by device, place, time and personalization. No ranking position can be guaranteed.

## Screenshot competitors: what was observed

| Competitor / page | Search-visible and page patterns | Safe takeaway for QuickFix; do not copy |
|---|---|---|
| RO Care India — Patna water-purifier service | Above-the-fold phone, package selector, service types, fixed visit/diagnosis rate card, service/AMC packages, booking counts and displayed ratings, long Patna explainer, FAQs. Its public robots file disallows account/cart/admin-like paths and points to a sitemap index with about 27 child sitemaps for service, locality, product, category and editorial content. Live page exposes LocalBusiness, Organization, Service and FAQPage JSON-LD. | Make the service choice and scope easy to compare; only publish owner-confirmed rates and real feedback. Use an XML sitemap index only if the genuine inventory is large enough to need one. Never copy its booking counts, ratings, offers or brand assets. |
| Patna RO Service (`patnaroservice.co.in`) | Local contact CTA, address, long company/service sections, claimed years/project counts, testimonials, service list, WhatsApp action. The fetched page included repeated testimonial text and metric counters rendered as `0+`; robots allows crawling. Its sitemap endpoint returned HTTP 406 in this audit, so the sitemap could not be reviewed. | Real local identity, contact consistency and genuinely useful service details are helpful. Avoid repeated/placeholder metrics and fabricated testimonials. A sitemap needs to be fetchable, valid XML and use the canonical host. |
| RO Sale & Services — Patna | Clear starting prices, separate repair/service/installation/uninstallation cards, detailed AMC tiers, repeated call CTAs and a request form. Page makes strong claims such as 24/7, 2-hour responses, “verified” staff and warranty; those remain the competitor's claims. Sitemap index has posts/pages/products/local child maps; live JSON-LD includes Organization, WebSite, WebPage and BreadcrumbList. | Service distinctions, clear inclusions/exclusions and an easy enquiry action can help. Do not reuse rates, promises, warranty or their reviews. Publish only terms QuickFix can actually fulfil. |
| Urban Company — Patna water-purifier category | Product-style service menu with fixed packages/rates, verified platform reviews, booking flow, a five-step diagnostic/estimate/approval/repair/QA process, brand-specific parts and detailed FAQs. Live JSON-LD includes Organization, WebPage, BreadcrumbList and FAQPage; robots file is platform-wide. | Explain the customer's next steps, estimate approval and service categories. QuickFix must not imply Urban Company's network, ratings, warranties, parts supply or guarantees. Use original service photographs and owner-confirmed operating evidence. |
| Mannubhai — Patna water-purifier service | Repair/service/install/uninstall and multi-tier AMC cards; detailed inclusions/exclusions, brand terms, FAQs and business/contact content. Sitemap is an index split across service verticals. Live JSON-LD includes LocalBusiness, Service, FAQPage and BreadcrumbList. | Detailed plan scope and useful pre-visit questions help customers. Do not copy package rates, certificates, ratings, address, claims or generic brand paragraphs. |
| RO Service Patna (`roserviceinpatna.in`) — seen in earlier user screenshots | Direct call/WhatsApp, booking/pricing/AMC/brand/category paths. Public sitemap contains roughly 137 URLs, including booking, price, category and brand routes. Its robots permits crawl except admin/API. The live page has multiple business/site and FAQ schema types. | Keep QuickFix's core service paths crawlable and conversion actions clear. A large URL count is not itself a ranking tactic; index only useful, original URLs. |

## QuickFix live checks observed

- Root, core service pages, contact, FAQ, shop and directory routes responded successfully during the snapshot.
- Public phone and WhatsApp links now rendered `+91 96612 88308` / `919661288308` at the last live recheck. Earlier they had rendered all-zero placeholders. Keep Vercel Production values and the admin business profile consistent.
- `/robots.txt` pointed to the correct HTTPS sitemap host, but still disallowed `/admin`, `/control/` and `/cart`. Blocking those pages prevents crawlers from reading their noindex metadata. Private admin access must be protected by authentication, not robots.txt.
- `/sitemap.xml` used the correct `https://www.quickfixro.app` host and listed nine URLs: home, service index, about, contact, FAQ, and four service detail pages. The area, brand and empty shop pages were not listed. A previous live response gave changing/future-looking `lastmod` values on every route; static routes should omit lastmod instead of claiming each page changed on every sitemap request.
- The homepage and `/ro-service-in-patna` emitted LocalBusiness-like structured data with only a city/state address, not a verified street/service-business address. Service pages emitted Service and FAQPage; FAQ content was visible. Area pages and the empty shop had weak/index-unworthy content; product catalogue was empty.
- The production `/api/admin/login` returned HTTP 503: admin secrets are not completely configured. This is a real setup blocker; do not claim the console works until configured secrets and database flows are tested.
- The live service page displayed ₹299 and ₹499 starting rates from its database. These values were not present in the verified seed or confirmed by the owner. Current source therefore defaults all public service prices to quote-only unless `PUBLIC_SERVICE_PRICES_VERIFIED=true` is explicitly set after owner review.

## Source changes in this review

- One stable JSON-LD graph in the root layout: `Organization` + `WebSite`, with a shared canonical ID and verified public contact number. No made-up street address, reviews, aggregate ratings, sameAs profile, manufacturer affiliation or unsupported LocalBusiness eligibility claim.
- Service pages use a consistent `Service` entity referencing the Organization, plus `BreadcrumbList`; visible FAQ content is represented by `FAQPage` only where it matches the page. Dedicated, original enquiry pages now exist for repair, installation, uninstallation, filter replacement, AMC/maintenance and commercial RO.
- Product/category routes use breadcrumbs; no `Offer` price/stock schema is emitted for enquiry-only catalogue products. Out-of-stock or empty catalogue routes stay out of search.
- `robots.txt` allows Google to fetch noindex admin/cart pages and disallows only `/api/`; admin security remains session/authentication-based.
- Sitemap is canonical-host only; includes only core indexable pages, service pages and, when real published in-stock records exist, the catalogue/category/product URLs. It omits noindex policies, empty shop, cart, admin, API, thin locality templates, thin brand templates and empty reviews. Static pages don't get a fake per-request lastmod.
- Template-only brand/locality detail pages remain `noindex` until each gains real, distinctive, owner-verified useful information. QuickFix currently has 97 locality labels including duplicates/outer areas; do not ask Google to index 97 near-identical doorway pages.
- Phone fallback validates/rejects placeholder all-zero numbers. Service prices remain hidden by default. Business-contact address remains general Patna wording because a verified street address was not supplied.
- Added scoped npm overrides for vulnerable transitive `effect` (under `@prisma/config`) and `cross-spawn`; lockfile resolves patched `effect@3.22.5` and `cross-spawn@7.1.2`. `npm audit --omit=dev --audit-level=high` now passes. Recheck/remove overrides when Prisma updates its own dependency pins.

## Verification performed for this source package

- `npm run typecheck` and `npm run build` both passed after a clean `npm ci`. The build generated all 120 static pages and includes the new service routes. Local validation ran on Node 20.20.2, below the project's declared Node `>=22` engine, so use Node 22+ for the user's local repeat build/deployment environment.
- Production HTML smoke tests returned HTTP 200 for the homepage, core service pages, new service pages, contact, FAQ, sample locality/brand pages, shop and admin login. Canonical URLs used `https://www.quickfixro.app`; the robots file and sitemap had no localhost URLs. The sitemap contained 11 intended canonical pages; sample thin locality/brand and empty shop pages emitted `noindex` and were omitted. Unauthenticated admin service API returned 401.
- `npm audit --omit=dev --audit-level=high` passes after lockfile overrides. The package lock resolves patched transitive `effect@3.22.5` and `cross-spawn@7.1.2`. Reassess those overrides after Prisma updates its dependency pins.
- The ZIP was validated for archive integrity. This workspace copy has no `.git` metadata, so a Git diff could not be generated here; `APPLY.ps1` is included and still checks the intended existing remote/branch, secret files and explicit typed approval before any commit/push. No commit, push or deployment was performed.

## What it takes to build local visibility (not a ranking promise)

1. Verify the real business and eligible service-area setup in Google Business Profile. Use one accurate name, phone and location configuration; do not create a separate profile for every locality or domain.
2. Verify `quickfixro.app` in Search Console (Domain property preferred). After production deploy, inspect `/robots.txt` and `/sitemap.xml`, submit the sitemap, inspect the homepage and main service URLs, fix any reported blocked/noindex/canonical issues, then request indexing for important updated URLs.
3. Only index a locality page once QuickFix can substantiate service availability and give that locality page useful non-duplicated value (owner-approved coverage, real local service details/photos, genuine customer evidence, or a useful locality-specific guide). A form plus a swapped locality name is not enough.
4. Add real owner-approved photos and original diagnostic guidance; keep contact, service scope, terms and pricing consistent across site, GBP and legitimate local listings. Collect reviews only from real customers after completed work; never buy or fabricate them.
5. Keep `https://www.quickfixro.app` as the canonical host in Vercel Production. After deployment, check redirects from HTTP and non-www; every page should point to the canonical URL, return the expected status and not be accidentally noindexed.
6. Monitor Search Console indexing and query/page reports for several weeks. Schema and sitemap help machines understand/discover pages; they do not force crawling, indexing or high rankings.

## Google Search Central references

- Sitemap creation/submission, absolute canonical URLs, accurate `lastmod`, and the fact that sitemap submission is only a hint: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- LocalBusiness structured data requirements: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Search spam policies, including doorway abuse and scaled content abuse: https://developers.google.com/search/docs/essentials/spam-policies
- Search Console URL Inspection and request-indexing limitations: https://support.google.com/webmasters/answer/9012289?hl=en

## Public sources reviewed

- https://www.rocareindia.com/ro-water-purifier-service-patna
- https://www.rocareindia.com/robots.txt and https://www.rocareindia.com/sitemap.xml
- https://patnaroservice.co.in/ and https://patnaroservice.co.in/robots.txt
- https://rosaleandservices.com/ro-service-in-patna/
- https://rosaleandservices.com/robots.txt and https://rosaleandservices.com/sitemap_index.xml
- https://www.urbancompany.com/patna-ro-repair
- https://www.urbancompany.com/robots.txt
- https://www.mannubhai.com/patna/water-purifier-service
- https://www.mannubhai.com/robots.txt and https://www.mannubhai.com/sitemap.xml
- https://www.roserviceinpatna.in/robots.txt and https://www.roserviceinpatna.in/sitemap.xml
- https://www.quickfixro.app/robots.txt and https://www.quickfixro.app/sitemap.xml

## Follow-up visual/contact update

- The homepage now uses a clearer Patna RO-service H1 and matching title, description, Open Graph and Twitter metadata.
- A visible `tel:` phone link with the verified business number is in the strip above the header; the header also has a clickable call action on desktop and mobile. Existing WhatsApp/contact actions remain. The phone is taken from the business profile settings/fallback rather than hard-coded into the new link.
- Existing photo-style site assets are explicitly marked illustrative; no competitor photographs or unlicensed stock photos were copied. They are not photographs of QuickFix staff or proof of a real completed job. Replace them with owner-provided photos of the actual technician, work, purifier and parts when available.
- Search Console's domain TXT verification string belongs in the authoritative DNS provider's TXT records (usually host/name `@`, exact Google-provided value, default TTL), not in website source, sitemap, or public page metadata. Once propagated, click Verify in Search Console. DNS changes can take time; retry later if needed.
- Follow-up checks after the visual/contact change: typecheck and production build passed; local homepage responded HTTP 200 and server-rendered the clickable phone CTA and Open Graph title. `npm audit --omit=dev --audit-level=high` passed. No DNS record was changed from this workspace.

## SEO implementation follow-up — 11 November 2026

### Live-site snapshot before these source edits

- QuickFix `robots.txt` permits site crawling except `/api/` and points to the canonical sitemap.
- The sitemap had 11 URLs; each returned HTTP 200, self-canonical, index/follow metadata. It omitted thin/noindex brand and locality directories and had no static `lastmod` values. No sitemap/robots change was needed.
- The homepage emitted `Organization` and `WebSite` JSON-LD, with Patna as service area but no street address. Contact content showed only “Patna, Bihar.”
- Local competitor results/pages reviewed included Urban Company, Patna RO Service Center, HomeSpark, Aqua Perl/ROKADoctor, RO Care India and other local providers. Competitor pages commonly emphasize service type, prices, locality coverage, testimonials or trust claims; QuickFix should only publish verified prices, real service evidence and genuine reviews. Their copy/assets/claims were not reused.

### Source changes in this follow-up

- The owner-confirmed address `Bailey Road, MLA Colony, Raja Bazar, Indrapuri, Patna, Bihar 800014, India` is now the safe public fallback in `src/lib/env.ts` and `.env.example`. Old city-only values saved in the business profile fall back to this full address; other explicit profile addresses remain configurable.
- `src/lib/seo-schema.ts` now emits one `LocalBusiness` entity using that PostalAddress, Patna service area and the existing verified phone. It intentionally does not invent opening hours, coordinates, ratings, reviews, affiliations or a walk-in promise. The visible `/contact` page distinguishes the business address from service coverage and says to contact the team before visiting.
- `src/app/layout.tsx` retains canonical metadata and robots settings, improves global Open Graph/Twitter image metadata, and includes the authorized Google HTML/meta verification token. This token does not itself prove Search Console verification; after deployment, the owner must click Verify. DNS TXT verification is a separate method.
- Existing safe crawl rules and the 11-URL sitemap strategy remain unchanged. Locality and brand template routes remain noindex and are not added to the sitemap; avoid near-duplicate doorway pages.

### Validation and release status

- `npm run typecheck` passed.
- `npm run build` passed on the workspace runtime Node 20.20.2. The project declares Node `>=22`; use Node 22+ for the user's repeatable local deployment build.
- These edits are source-only. No Git commit/push, live deployment, Search Console verification, DNS update or ranking outcome is claimed.

### Remaining local-SEO actions

1. Confirm the Google Business Profile has the same real address/contact details and uses the correct business/service-area configuration.
2. Extract the source update into the existing checked-out repository, review `git status`, run Node 22+ typecheck/build, then use the guarded `APPLY.ps1` only after checking its remote, branch and listed changes. Approve the production push only if intended.
3. After deployment, inspect the public contact page, homepage JSON-LD, canonical host, `/robots.txt` and `/sitemap.xml`. Click Verify in Search Console for the HTML/meta method, submit the sitemap and inspect the main page URLs. These actions are not guaranteed indexing or ranking.
4. Keep genuine customer reviews, original content/photos, accurate coverage, current prices/terms, contact details and business profile consistent. Never create a separate page/profile for every locality or claim #1 rankings.
- Verification method clarification: a Google **Domain property** normally uses the TXT record from Search Console and must be added at the authoritative DNS host. A separate authorized HTML/meta verification token may be added as a `google-site-verification` meta tag; deployment alone does not verify the property, so the owner must still click Verify and confirm success.

## Follow-up admin-console expansion (source only)

- Added a responsive owner-workspace layout with navigation, operational metrics, latest service enquiries/orders and low-stock counts.
- Expanded product editor/storage with up to eight photo URLs, line-based specifications, SEO fields, stock and archive/restore. Secure uploads remain optional and require owner Cloudinary credentials.
- Added site-default/homepage SEO settings stored in the admin Settings table; product meta is per product. Other fixed service pages remain source-managed.
- Added a private customer directory for contacts attached to manual customer-confirmed orders; incoming service requests stay in a separate Enquiries area.
- Added a manual order ledger with customer/address/items, catalog-derived price, owner-entered shipping, stock reservation/cancellation restock, status/payment tracking and audit logs. Payment status starts Pending; no gateway or online checkout was added. Tax is not calculated in the ledger and must be confirmed by the owner.
- Added three additive PostgreSQL fields (`Product.galleryUrls`, `Product.specifications`, `Order.adminNote`). Production must receive an owner-reviewed additive schema sync before these new APIs/forms are used. Procedure is documented in `docs/admin-console-operator-guide-hi.md`.
- Verification: `npm run typecheck`, production build, and `npm audit --omit=dev --audit-level=high` passed in this workspace. Database-backed admin writes were not exercised against the owner's live database. No commit, push, deployment or DB migration was performed.
