import type { MetadataRoute } from 'next';
import { env } from '@/lib/env';
import { prisma } from '@/lib/prisma';
import { servicePages } from '@/lib/public-content';

// Catalogue changes need not trigger live DB queries on every crawler request.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = env.NEXT_PUBLIC_SITE_URL;
  // Only canonical pages with indexable content belong here. Noindex policies, empty catalogues,
  // thin locality/brand templates, cart, admin and API routes are intentionally omitted.
  const corePaths = ['', '/ro-service-in-patna', '/about', '/contact', '/faq'];
  let categories: { slug: string }[] = [];
  let products: { slug: string; updatedAt: Date }[] = [];
  let hasProducts = false;

  // During Vercel's static build, publish the complete core sitemap without querying
  // the production database. ISR refreshes it later and can include live catalogue URLs.
  if (process.env.NEXT_PHASE !== 'phase-production-build') {
    try {
      const [categoryRows, productRows, productCount] = await Promise.all([
      prisma.category.findMany({
        where: { active: true, products: { some: { status: 'PUBLISHED', stock: { gt: 0 } } } },
        select: { slug: true }
      }),
      prisma.product.findMany({
        where: { status: 'PUBLISHED', stock: { gt: 0 } },
        select: { slug: true, updatedAt: true },
        orderBy: { updatedAt: 'desc' },
        take: 50000
      }),
      prisma.product.count({ where: { status: 'PUBLISHED', stock: { gt: 0 } } })
    ]);
    categories = categoryRows;
    products = productRows;
    hasProducts = productCount > 0;
    } catch { /* Serve core local service URLs even if optional catalogue DB is unavailable. */ }
  }

  const urls: MetadataRoute.Sitemap = [
    ...corePaths.map((path) => ({ url: `${base}${path}` })),
    ...servicePages.map((service) => ({ url: `${base}/${service.slug}` })),
    ...(hasProducts ? [{ url: `${base}/shop` }] : []),
    ...categories.map((category) => ({ url: `${base}/shop/category/${category.slug}` })),
    ...products.map((product) => ({ url: `${base}/shop/${product.slug}`, lastModified: product.updatedAt }))
  ];

  return urls;
}
