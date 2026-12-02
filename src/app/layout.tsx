import type { Metadata } from 'next';
import './globals.css';
import { env } from '@/lib/env';
import { siteEntitySchema } from '@/lib/seo-schema';
import { getBusinessProfile } from '@/lib/business-profile';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  icons: { icon: '/favicon.svg' },
  openGraph: { type: 'website', locale: 'en_IN', siteName: 'QuickFix', title: 'QuickFix RO Service Enquiries in Patna', description: 'Enquire about independent RO repair, installation, maintenance and purifier parts in Patna.', images: ['/images/quickfix-hero-water-purifier.jpg'] },
  title: { default: 'QuickFix RO Service Enquiries in Patna', template: '%s' },
  description: 'Enquire about independent RO purifier repair, installation, maintenance and spare parts in Patna. Confirm address, availability and charges with QuickFix.',
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const profile = await getBusinessProfile();
  const schema = siteEntitySchema({ name: profile.name, phone: profile.phone });
  return <html lang="en-IN"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />{children}</body></html>;
}
