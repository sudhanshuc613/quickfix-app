import { env } from '@/lib/env';

export const organizationId = `${env.NEXT_PUBLIC_SITE_URL}/#organization`;
export const websiteId = `${env.NEXT_PUBLIC_SITE_URL}/#website`;

/** Factual business entity graph. Do not add unverified hours, ratings, affiliations or coordinates. */
export function siteEntitySchema(profile: { name: string; phone: string; address: string; state: string; pinCode: string }) {
  const streetAddress = profile.address
    .replace(/,?\s*Patna,?\s*Bihar(?:\s+\d{6})?(?:,?\s*India)?$/i, '')
    .replace(/,?\s*India$/i, '')
    .trim();
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': organizationId,
        name: profile.name,
        url: env.NEXT_PUBLIC_SITE_URL,
        telephone: profile.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: streetAddress || profile.address,
          addressLocality: 'Patna',
          addressRegion: profile.state || 'Bihar',
          postalCode: profile.pinCode || '800014',
          addressCountry: 'IN'
        },
        areaServed: { '@type': 'City', name: 'Patna' },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: profile.phone,
          contactType: 'customer service',
          areaServed: { '@type': 'City', name: 'Patna' }
        }
      }, 
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: env.NEXT_PUBLIC_SITE_URL,
        name: profile.name,
        publisher: { '@id': organizationId },
        inLanguage: 'en-IN'
      }
    ]
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${env.NEXT_PUBLIC_SITE_URL}${item.path}`
    }))
  };
}

export function serviceSchema(input: { name: string; serviceType: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    areaServed: { '@type': 'City', name: 'Patna' },
    provider: { '@id': organizationId }
  };
}
