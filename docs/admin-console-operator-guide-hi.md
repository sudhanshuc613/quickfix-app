# QuickFix Owner Console — phased operations guide

## What this admin release adds

- A responsive owner workspace with persistent navigation, overview metrics, recent enquiries/orders, low-stock counts, and quick links.
- Existing catalog management is expanded: product drafts, publish/archive/restore, SKU, category/brand, price/MRP, stock, GST/HSN, image URL, multi-photo gallery URLs, line-based specifications and per-product SEO title/description. Secure Cloudinary uploads still require the owner's Cloudinary credentials.
- New site SEO screen edits default and homepage title/description. It does not alter every static service page or guarantee Google's displayed snippet/rank.
- Private customer directory shows customer records created through confirmed manual orders. It is separate from service enquiries and is not a list of every site visitor.
- Manual order ledger records only actual sales confirmed by the owner/customer. It captures customer/address/items, uses catalog price, reserves stock, tracks order/payment statuses and restores stock when an order is cancelled. Payment remains pending unless the owner verifies it and updates the record.
- Online checkout, online payment, shipping integrations, customer login/OTP, automatic invoices and staff roles are not part of this phase. Website service requests remain enquiries—not bookings or paid orders.

## Before enabling the new catalog/order fields on production

This release adds three fields to the existing PostgreSQL schema: `Product.galleryUrls`, `Product.specifications`, and `Order.adminNote`. Take/confirm a database restore point first. Then, from the project root on the owner's machine:

1. Confirm the correct production Neon project/branch and create/confirm a restore point first.
2. In Neon SQL Editor on that production branch, run this additive, repeatable SQL (it preserves existing rows):

```sql
ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "galleryUrls" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Product" ADD COLUMN IF NOT EXISTS "specifications" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[];
ALTER TABLE "Order" ADD COLUMN IF NOT EXISTS "adminNote" TEXT NOT NULL DEFAULT '';
```

If `Product` or `Order` does not exist, stop—do not create a new schema on an uncertain database; confirm the production DB setup first.

Alternatively, from the project root with Node.js 22+, use the direct/unpooled Neon connection as `DIRECT_URL` and run `npm run db:push`. Never use `--force-reset` or `--accept-data-loss`.
3. Deploy the source update only after the schema is ready. `Setting` already needs to exist for the SEO form; if it does not, complete the base Prisma setup first.

If schema sync is not complete, the Orders API returns a database setup message and new gallery/specification saves can fail. Do not create fake customer/order/product records to test production; use a staging DB for test orders.

## Cloudinary product-photo uploads

Image URL entry works without Cloudinary. To use the upload control, configure the owner's Cloudinary account variables in Vercel Production: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`. Keep the API secret server-only. Upload genuine QuickFix/product photos only when the owner has rights to use them. Use the main photo and up to eight gallery URLs; photos should accurately show the product and compatible part, with descriptive alt text handled from product name.

## Manual orders and customer privacy

- Create an order only after the customer confirms the sale, not when a service enquiry arrives.
- Product price is read from the catalog at the time the order is recorded; shipping is entered by the owner. The ledger does not calculate GST/tax or create a tax invoice—confirm tax treatment and the final amount with the customer first.
- Payment starts as `PENDING`. Mark `PAID` only after checking the actual payment proof outside this app. There is no payment processor in this phase.
- The order stores the customer phone and delivery address. Keep access private, use it only for fulfillment/support, and avoid exporting/sharing screenshots containing personal data.
- Cancellation restores reserved stock. Changing an order back from `CANCELLED` requires available stock. Returns/refunds still need manual checks and operational policy.

## Search appearance

The SEO settings screen controls global defaults and the homepage metadata. Product records keep their own SEO fields. Service pages with fixed source metadata need a code update for custom per-page copy. Write truthful, useful content; do not insert unsupported ratings, warranties, rates, address details or service guarantees. After saving, Search Console can be used to inspect the URL; there is no indexing or rank guarantee.

## Deployment boundary

The upload helper confirms the expected repository/branch and asks before a commit/push. This workspace package has not been pushed or deployed. Production variable/database changes remain the owner's responsibility; do not place admin secrets in the ZIP, Git, or public support screenshots.
