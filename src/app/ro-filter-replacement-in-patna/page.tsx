import type { Metadata } from 'next';
import { ServiceLanding } from '@/components/seo-page';
import { servicePages } from '@/lib/public-content';
const data = servicePages.find((item) => item.slug === 'ro-filter-replacement-in-patna')!;
export const metadata: Metadata = { title: 'RO Filter Replacement in Patna | QuickFix', alternates: { canonical: '/ro-filter-replacement-in-patna' }, description: data.summary };
export default function Page() { return <ServiceLanding data={data} />; }
