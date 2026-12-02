import { z } from 'zod';

const CANONICAL_SITE_URL = 'https://www.quickfixro.app';
const VERIFIED_BUSINESS_PHONE = '+91 96612 88308';
const VERIFIED_WHATSAPP_NUMBER = '919661288308';
const VERIFIED_BUSINESS_ADDRESS = 'Bailey Road, MLA Colony, Raja Bazar, Indrapuri, Patna, Bihar 800014, India';

function resolvePublicSiteUrl() {
  // On all Vercel deployments, including previews, keep canonicals/sitemaps on the live production host.
  if (process.env.VERCEL === '1') return CANONICAL_SITE_URL;
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return CANONICAL_SITE_URL;
  try {
    const parsed = new URL(configured);
    if (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1' || parsed.hostname === '0.0.0.0') {
      // Production had a localhost value configured; never publish it as canonical/sitemap URLs.
      return CANONICAL_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return CANONICAL_SITE_URL;
  }
}

function validPublicAddress(value: string | undefined, fallback: string) {
  const address = value?.trim();
  if (!address || /^(?:patna(?:,\s*bihar)?|bihar)(?:\s+\d{6})?(?:,?\s*india)?$/i.test(address)) return fallback;
  return address;
}

function validPublicNumber(value: string | undefined, fallback: string) {
  if (!value?.trim()) return fallback;
  const digits = value.replace(/\D/g, '');
  const subscriberNumber = digits.startsWith('91') && digits.length > 10 ? digits.slice(2) : digits;
  // Reject placeholder values such as +91 00000 00000 / 910000000000.
  if (subscriberNumber.length < 10 || /^0+$/.test(subscriberNumber)) return fallback;
  return value.trim();
}

const publicEnv = z.object({
  NEXT_PUBLIC_SITE_URL: z.string().url(),
  NEXT_PUBLIC_BUSINESS_PHONE: z.string().min(10),
  NEXT_PUBLIC_WHATSAPP_NUMBER: z.string().min(10),
  NEXT_PUBLIC_BUSINESS_ADDRESS: z.string().default(VERIFIED_BUSINESS_ADDRESS)
});

export const env = publicEnv.parse({
  NEXT_PUBLIC_SITE_URL: resolvePublicSiteUrl(),
  NEXT_PUBLIC_BUSINESS_PHONE: validPublicNumber(process.env.NEXT_PUBLIC_BUSINESS_PHONE, VERIFIED_BUSINESS_PHONE),
  NEXT_PUBLIC_WHATSAPP_NUMBER: validPublicNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER, VERIFIED_WHATSAPP_NUMBER),
  NEXT_PUBLIC_BUSINESS_ADDRESS: validPublicAddress(process.env.NEXT_PUBLIC_BUSINESS_ADDRESS, VERIFIED_BUSINESS_ADDRESS)
});
