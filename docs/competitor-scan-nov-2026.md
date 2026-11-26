# Patna RO search screenshot: competitor pattern review

**Reviewed:** 11 Nov 2026; these are observations from the user's screenshots plus public page fetches, not a verified organic ranking audit. Search positions vary by location, history and date. Competitor rates, warranties, reviews, ratings, phone numbers, authorisation, water-quality statements and experience claims must not be treated as QuickFix facts.

## Screenshots identify these results

- `roservicecentrepatna.in` — RO Service Centre Patna / Gulzarbagh.
- Justdial — Patna RO purifier repair listings.
- `rosaleandservices.com` — RO Sale & Services.
- `roserviceinpatna.in` — RO Service Patna, separate from the above sites.
- RO Care India (`rocareindia.com`).
- OneDios (`onedios.com`).
- Mannubhai (`mannubhai.com`).
- Mr Service Expert (`mrserviceexpert.com`).

## What the visible pages do

| Example | Patterns observed in the visible/current page | QuickFix-safe lesson |
|---|---|---|
| RO Service Centre Patna (Gulzarbagh) | Locality H1, long repair/service copy, fault list, photo sections, FAQ, price table, call CTA. The page also contains claimed years/technician counts, reviews, same-day coverage and water-safety/TDS assertions. | Keep clear locality enquiry routes, issue-based sections, FAQs and a clear contact action. Only add prices, photos, coverage, technical advice or proof that QuickFix can substantiate. Avoid near-identical doorway text. |
| RO Sale & Services | Immediate phone/call and callback form, task/service cards, starting rates, AMC tiers with included/excluded items, brand sections, locality links. | An owner-maintained rate card and honest inclusion/exclusion notes are helpful. QuickFix must not reuse their prices, two-hour claims, ratings or testimonials. |
| RO Service Patna (`roserviceinpatna.in`) | Strong offer badges and click-to-call/WhatsApp, fixed visit price, service warranty, large brand strip, products/shop, booking and order tracking, visible ratings. | Make booking/contact paths and real catalog easy to find. Do not copy fixed pricing, service guarantees, review counts, product catalog or trademark assets. |
| RO Care India | Service selector with task icons, multiple service and AMC cards with itemised details and CTA/add-to-cart pattern; service/app content. | Separate repair, routine service, installation, removal and AMC options; clarify that price and included parts require owner-approved terms. No borrowed prices/ratings/claims. |
| Mannubhai | Installation/uninstallation/repair/service and several AMC plans, task cards, instructions, app/contact content and FAQ. | A comparison structure can make the service choice easier. QuickFix should show only real, locally offered plans and written coverage. |
| Mr Service Expert | National appliance-service template, Patna brand routes and keyword-oriented brand/service content. Fetch/search surfaced some generic/repetitive text. | Brand landing pages should answer model-identification and compatibility questions with genuinely useful original content; don't mass-clone keyword pages or imply manufacturer authority. |
| OneDios | Multi-step request UX: select service, confirm customer details, choose preferred date, then provider follow-up; brand/product records and reminders are platform patterns. | Collect service, contact, model, locality and preferred-time details with consent; a request remains pending until the provider confirms it. No false "authorized" status or availability. |
| Justdial | Directory/search result with many providers, contact/enquiry options, categories, photos and reviews. | Keep QuickFix phone/name/service info consistent and request real reviews only after work. Do not claim directory verification, review scores or copy profiles. |

## Changes made to QuickFix after review

- Added a responsive services menu, service-specific pages, locality/brand directories and enquiry forms.
- The form stores consented service requests in the database when configured and sends optional WhatsApp follow-up. It says a request is not an appointment; appointment confirmation remains manual.
- Added a browser-local spare-parts enquiry cart. It creates only a WhatsApp draft, not a stock reservation or paid order.
- Added an owner-editable service menu/price screen: `/control/services`. `₹0` means no price is shown and the customer is asked to request an estimate. Public service prices are now hidden unless `PUBLIC_SERVICE_PRICES_VERIFIED=true`; the default is quote-only to avoid publishing stale or unverified database prices. No competitor pricing is copied.
- Added an authenticated password-change screen (`/control/security`) using the current password plus TOTP; it saves a bcrypt hash to the configured database.
- The owner console remains reachable at `/admin` by direct URL, but its sign-in link is intentionally not shown in any public navigation or footer. Initial authentication still requires private owner secrets and a configured production database.
- Removed the generic locality and brand-detail pages from the XML sitemap and marked those template-based detail pages `noindex` until they can be made distinct with owner-verified local or model-specific information. The empty reviews page is also `noindex` and excluded from the sitemap until genuine customer feedback exists.
- Replaced public-facing “being built” / owner-to-do policy text with present-tense, enquiry-only wording; the site still does not claim online payment, confirmed bookings, manufacturer authorisation, universal coverage or a fixed warranty.

## Live-site checks from the supplied domain

- `https://www.quickfixro.app/admin` redirects to `/control/login` as intended. A safe dummy sign-in request returned HTTP 503 with “Admin sign-in is not configured yet”; at least one of `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `ADMIN_TOTP_SECRET`, or `SESSION_SECRET` is missing in the production deployment. No username/password can be retrieved from the public site or GitHub.
- The live homepage, service page and contact page were publishing `+91-00000-00000` / `910000000000` links. Runtime environment parsing now rejects all-zero placeholder phone values and falls back to the verified contact already recorded in the project README (`+91 96612 88308`, WhatsApp `919661288308`). Owner must verify if those should remain current.
- Live `robots.txt` and `sitemap.xml` were using `http://localhost:3000`. Runtime canonical URL handling now replaces localhost with the user-supplied production canonical `https://www.quickfixro.app`.
- Live `/ro-service-in-patna` displayed ₹299/₹499 values from the production database. These are not in the current verified seed. Public rates are now hidden by default until the owner confirms every saved value and enables `PUBLIC_SERVICE_PRICES_VERIFIED=true`.

## What still matters for ranking

- A competitor screenshot is not proof of current positions for every Patna user or query. No one can guarantee a first-page/rank outcome.
- The 97 locality URLs use a shared template. They should be indexed only when each page earns its place with distinctive, accurate local value; otherwise reduce the indexable set or improve pages with owner-verified coverage, useful details and genuine local evidence. Do not make city/domain doorway sites.
- Complete the Google Business Profile accurately for the real business; don't create duplicate profiles for each website, service or locality. Add a second location only if it is a genuinely eligible staffed/operating location.
- Build real entity/contact consistency, valid HTTPS/canonicals/sitemap, fast accessible pages, owner-approved photos, original troubleshooting help, real service-price terms, real review acquisition and useful internal links. Earn local citations/links legitimately; do not buy fake reviews or links.
- Business identity, service coverage, prices, response promises, credentials, customer evidence, actual RO technical advice and policy/legal terms require owner review. Payment and OTP workflows stay disabled until their providers are configured and tested.
