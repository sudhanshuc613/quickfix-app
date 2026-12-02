import type { Metadata } from 'next';
import './globals.css';
import { env } from '@/lib/env';
import { siteEntitySchema } from '@/lib/seo-schema';
import { getBusinessProfile } from '@/lib/business-profile';
import { getSiteSeo } from '@/lib/site-seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSiteSeo();
  return {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
    icons: { icon: '/favicon.svg' },
    openGraph: { type: 'website', locale: 'en_IN', siteName: 'QuickFix', title: seo.siteTitle, description: seo.siteDescription, images: ['/images/quickfix-hero-water-purifier.jpg'] },
    title: { default: seo.siteTitle, template: '%s' },
    description: seo.siteDescription,
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const profile = await getBusinessProfile();
  const schema = siteEntitySchema({ name: profile.name, phone: profile.phone });
  return <html lang="en-IN"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />{children}</body></html>;
}
