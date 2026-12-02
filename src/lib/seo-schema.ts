import { env } from '@/lib/env';

export const organizationId = `${env.NEXT_PUBLIC_SITE_URL}/#organization`;
export const websiteId = `${env.NEXT_PUBLIC_SITE_URL}/#website`;

/** Stable, factual entity graph shared by every public route. No fabricated street address, ratings or affiliations. */
export function siteEntitySchema(profile: { name: string; phone: string }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organizationId,
        name: profile.name,
        url: env.NEXT_PUBLIC_SITE_URL,
        telephone: profile.phone,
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
