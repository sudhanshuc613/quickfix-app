import { cache } from 'react';
import { env } from '@/lib/env';
import { prisma } from '@/lib/prisma';

export const telephoneHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`;

export type BusinessProfile = { name: string; legalName: string; gstin: string; state: string; pinCode: string; phone: string; whatsapp: string; email: string; address: string; hours: string };
const defaults: BusinessProfile = { name: 'QuickFix RO Care', legalName: '', gstin: '', state: 'Bihar', pinCode: '800014', phone: env.NEXT_PUBLIC_BUSINESS_PHONE, whatsapp: env.NEXT_PUBLIC_WHATSAPP_NUMBER, email: '', address: env.NEXT_PUBLIC_BUSINESS_ADDRESS, hours: 'Call or WhatsApp to confirm current availability' };

function publicAddress(value: unknown) {
  if (typeof value !== 'string' || !value.trim()) return defaults.address;
  const address = value.trim();
  return /^(?:patna(?:,\s*bihar)?|bihar)(?:\s+\d{6})?(?:,?\s*india)?$/i.test(address) ? defaults.address : address;
}

export const getBusinessProfile = cache(async (): Promise<BusinessProfile> => {
  // Static pages are built in Vercel workers that may not be able to reach the production
  // database. Use verified environment defaults at build time; ISR requests can read live settings.
  if (process.env.NEXT_PHASE === 'phase-production-build') return defaults;
  try {
    const row = await prisma.setting.findUnique({ where: { key: 'businessProfile' }, select: { value: true } });
    if (!row || typeof row.value !== 'object' || row.value === null || Array.isArray(row.value)) return defaults;
    const stored = row.value as Record<string, unknown>;
    return {
      name: typeof stored.name === 'string' ? stored.name : defaults.name,
      legalName: typeof stored.legalName === 'string' ? stored.legalName : defaults.legalName,
      gstin: typeof stored.gstin === 'string' ? stored.gstin : defaults.gstin,
      state: typeof stored.state === 'string' ? stored.state : defaults.state,
      pinCode: typeof stored.pinCode === 'string' ? stored.pinCode : defaults.pinCode,
      phone: typeof stored.phone === 'string' && !stored.phone.includes('00000') ? stored.phone : defaults.phone,
      whatsapp: typeof stored.whatsapp === 'string' && !stored.whatsapp.includes('000000') ? stored.whatsapp : defaults.whatsapp,
      email: typeof stored.email === 'string' ? stored.email : defaults.email,
      address: publicAddress(stored.address),
      hours: typeof stored.hours === 'string' && stored.hours.trim() && !/^hours to be confirmed$/i.test(stored.hours.trim()) ? stored.hours : defaults.hours
    };
  } catch { return defaults; }
});
