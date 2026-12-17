import type { Metadata } from 'next';
import { getBusinessProfile } from '@/lib/business-profile';
import { PublicFooter, PublicHeader } from '@/components/seo-page';
import { breadcrumbSchema } from '@/lib/seo-schema';
const faqs = [
  { q: 'Do you cover my address?', a: 'Send your complete address or pin code. QuickFix will confirm whether a visit is available there; nearby areas are not automatically included.' },
  { q: 'Which purifier brands can I ask about?', a: 'You can enquire about Kent, Aquaguard, Pureit, Livpure, Havells, Blue Star, AO Smith, Whirlpool and other brands. Support depends on the particular model and parts availability.' },
  { q: 'What does an RO service visit cost?', a: 'Charges may vary by service, location, model and parts. Ask for the current visit charge and estimate before approving work.' },
  { q: 'Do you guarantee same-day service?', a: 'No fixed response time is guaranteed on this page. Contact the team to confirm an available visit window for your address.' },
  { q: 'Do replacement parts come with a warranty?', a: 'Warranty, duration and exclusions depend on the specific part and job. Ask for the written terms on your invoice or job sheet.' },
  { q: 'Can I order spare parts online?', a: 'No online ordering or payment is available. You may browse any published catalogue items and enquire; QuickFix must confirm model compatibility, stock, final price, delivery and terms before purchase.' }
];
export const metadata: Metadata = { title: 'RO Repair & Water Purifier Service FAQs | Patna | QuickFix', alternates: { canonical: '/faq' }, description: 'Answers about RO repair, purifier service availability, visit charges, parts, brands and warranty enquiries in Patna.' };
export default async function Page() {
  const profile = await getBusinessProfile();
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) };
  const crumbsLd = breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'FAQs', path: '/faq' }]);
  return <main className="seo-page"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbsLd).replace(/</g, '\\u003c') }} /><PublicHeader /><section className="seo-hero"><div className="container seo-hero-inner"><div><div className="eyebrow">HELP CENTRE · PATNA</div><h1>Frequently asked questions</h1><p>Quick answers about RO service enquiries, availability, estimates and parts.</p><a className="button button-orange" href={`https://wa.me/${profile.whatsapp}`}>Ask the team <span>→</span></a></div><div className="seo-hero-card"><span className="seo-card-mark">?</span><b>Need a specific answer?</b><p>Share your locality, purifier model and question with the team.</p></div></div></section><section className="faq-section"><div className="container faq-list faq-list-wide">{faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div></section><PublicFooter /></main>;
}
