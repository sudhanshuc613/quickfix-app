import { prisma } from '@/lib/prisma';
export type SiteSeo = { siteTitle: string; siteDescription: string; homeTitle: string; homeDescription: string };
export const defaultSiteSeo: SiteSeo = {
  siteTitle: 'QuickFix RO Care | Water Purifier Service, Patna',
  siteDescription: 'Contact QuickFix RO Care for water purifier repair, installation, filter replacement and maintenance enquiries in Patna. Confirm address coverage and estimate before service.',
  homeTitle: 'RO Repair & Water Purifier Service in Patna | QuickFix',
  homeDescription: 'Enquire about RO repair, installation, filter replacement and maintenance in Patna. Share your purifier model and locality; confirm availability and charges before work.'
};
export async function getSiteSeo(): Promise<SiteSeo> {
  // Avoid making production database queries while Vercel prerenders the static site.
  // The next ISR/page request can still read the saved SEO settings at runtime.
  if (process.env.NEXT_PHASE === 'phase-production-build') return defaultSiteSeo;
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'siteSeo' }, select: { value: true } });
    if (!setting || typeof setting.value !== 'object' || setting.value === null || Array.isArray(setting.value)) return defaultSiteSeo;
    const raw = setting.value as Record<string, unknown>;
    return Object.fromEntries(Object.keys(defaultSiteSeo).map((key) => [key, typeof raw[key] === 'string' && raw[key].trim() ? raw[key].trim() : defaultSiteSeo[key as keyof SiteSeo]])) as SiteSeo;
  } catch { return defaultSiteSeo; }
}
