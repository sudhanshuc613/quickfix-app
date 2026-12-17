import type { Metadata } from 'next';
import './globals.css';
import { env } from '@/lib/env';
import { siteEntitySchema } from '@/lib/seo-schema';
import { getBusinessProfile } from '@/lib/business-profile';
import { getSiteSeo } from '@/lib/site-seo';

// Cache public page HTML for 5 minutes, then refresh in the background. Admin/API routes can still opt into dynamic rendering.
export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSiteSeo();
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    icons: { icon: '/favicon.svg' },
    openGraph: { type: 'website', locale: 'en_IN', siteName: 'QuickFix', title: seo.siteTitle, description: seo.siteDescription, images: [{ url: '/images/quickfix-hero-water-purifier.jpg', width: 1376, height: 768, alt: 'Illustrative QuickFix RO purifier service scene' }] },
    twitter: { card: 'summary_large_image', title: seo.siteTitle, description: seo.siteDescription, images: ['/images/quickfix-hero-water-purifier.jpg'] },
    title: { default: seo.siteTitle, template: '%s' },
    description: seo.siteDescription,
    robots: { index: true, follow: true },
    verification: { google: 'C5IlhYFcVWPwkeRVIGgKgPguCcqgev6AcnFWarDY1BI' },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const profile = await getBusinessProfile();
  const schema = siteEntitySchema({ name: profile.name, phone: profile.phone, address: profile.address, state: profile.state, pinCode: profile.pinCode });
  return <html lang="en-IN"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />{children}</body></html>;
}
