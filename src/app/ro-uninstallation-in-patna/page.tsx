import type { Metadata } from 'next';
import { ServiceLanding } from '@/components/seo-page';
import { servicePages } from '@/lib/public-content';
const data = servicePages.find((item) => item.slug === 'ro-uninstallation-in-patna')!;
export const metadata: Metadata = { title: 'RO Uninstallation in Patna | QuickFix', alternates: { canonical: '/ro-uninstallation-in-patna' }, description: data.summary };
export default function Page() { return <ServiceLanding data={data} />; }
