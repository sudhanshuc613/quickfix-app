import { prisma } from '@/lib/prisma';
export type SiteSeo = { siteTitle: string; siteDescription: string; homeTitle: string; homeDescription: string };
export const defaultSiteSeo: SiteSeo = {
  siteTitle: 'QuickFix RO Care | RO Service in Patna',
  siteDescription: 'Independent RO repair, installation and maintenance enquiries in Patna. Confirm service availability, scope and charges with QuickFix.',
  homeTitle: 'RO Repair & Service in Patna | QuickFix RO Care',
  homeDescription: 'Enquire about RO repair, installation, filter replacement and maintenance in Patna. Call QuickFix to confirm availability and estimates.'
};
export async function getSiteSeo(): Promise<SiteSeo> {
  try {
    const setting = await prisma.setting.findUnique({ where: { key: 'siteSeo' }, select: { value: true } });
    if (!setting || typeof setting.value !== 'object' || setting.value === null || Array.isArray(setting.value)) return defaultSiteSeo;
    const raw = setting.value as Record<string, unknown>;
    return Object.fromEntries(Object.keys(defaultSiteSeo).map((key) => [key, typeof raw[key] === 'string' && raw[key].trim() ? raw[key].trim() : defaultSiteSeo[key as keyof SiteSeo]])) as SiteSeo;
  } catch { return defaultSiteSeo; }
}
