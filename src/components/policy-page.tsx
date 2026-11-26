import type { Metadata } from 'next';
import { StaticContentPage } from '@/components/static-content-page';
type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
export function PolicyPage({ title, description, sections }: { title: string; description: string; sections: Section[] }) {
  return <StaticContentPage title={title} eyebrow="CUSTOMER INFORMATION" lead={description} sections={sections} />;
}
export function policyMetadata(title: string, description: string): Metadata {
  return { title: `${title} | QuickFix`, description, robots: { index: false, follow: true } };
}
