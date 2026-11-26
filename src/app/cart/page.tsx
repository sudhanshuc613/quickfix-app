import type { Metadata } from 'next';
import { getBusinessProfile } from '@/lib/business-profile';
import { PublicFooter, PublicHeader } from '@/components/seo-page';
import { CartClient } from './cart-client';
export const metadata: Metadata = { title: 'Spare-parts Enquiry Cart | QuickFix Patna', description: 'Prepare an enquiry about selected RO spare parts. Compatibility, stock, delivery and payment must be confirmed before purchase.', robots: { index: false, follow: false } };
export default async function CartPage() { const profile = await getBusinessProfile(); return <main className="seo-page"><PublicHeader /><section className="seo-hero cart-hero"><div className="container"><div className="eyebrow">QUICKFIX · PATNA RO SPARES</div><h1>Enquiry cart</h1><p>Collect catalogue items and ask QuickFix to confirm details. This is not checkout.</p></div></section><section className="section"><div className="container"><CartClient whatsapp={profile.whatsapp} /></div></section><PublicFooter /></main>; }
