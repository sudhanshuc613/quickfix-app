import type { Metadata } from 'next';
import Link from 'next/link';
import { getBusinessProfile, telephoneHref } from '@/lib/business-profile';
import { PublicFooter, PublicHeader } from '@/components/seo-page';
import { QuickEnquiryForm } from '@/components/quick-enquiry-form';

export const metadata: Metadata = { title: 'Contact QuickFix RO Care | Patna Address & Phone', alternates: { canonical: '/contact' }, description: 'Call or WhatsApp QuickFix RO Care for water purifier service enquiries in Patna. Find the business address and confirm office availability before visiting.' };

export default async function Page() {
  const profile = await getBusinessProfile();
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hi QuickFix, please confirm RO service availability and office hours in Patna.')}`;
  return <main className="seo-page qf-contact-page">
    <PublicHeader />
    <section className="qf-contact-hero"><div className="container qf-contact-hero-grid"><div><div className="eyebrow">CONTACT QUICKFIX · PATNA</div><h1>Talk to the team about your RO purifier.</h1><p>Share your locality, purifier brand/model and the issue. We’ll confirm whether service is available and discuss the next step before any visit is scheduled.</p><div className="hero-actions"><a className="button button-orange" href={telephoneHref(profile.phone)}>Call {profile.phone}<span>↗</span></a><a className="button qf-button-white" href={wa}>WhatsApp us<span>↗</span></a></div></div><div className="qf-contact-card"><span className="qf-contact-icon">☎</span><small>QUICKFIX CONTACT</small><b>{profile.phone}</b><span>Call ahead to confirm current availability.</span></div></div></section>
    <div className="container crumbs"><Link href="/">Home</Link><span>›</span><span>Contact</span></div>
    <section className="qf-contact-details"><div className="container qf-contact-grid"><article><div className="eyebrow">PUBLIC OFFICE ADDRESS</div><h2>QuickFix RO Care · Patna</h2><address>{profile.address}</address><p>Please call before travelling to confirm office hours and that a team member is available. A website enquiry does not confirm an appointment.</p><div className="qf-contact-actions"><a className="button button-orange" href={telephoneHref(profile.phone)}>Call before visiting</a><a className="qf-contact-wa" href={wa}>Message on WhatsApp →</a></div></article><aside><span aria-hidden="true">⌖</span><b>Patna, Bihar</b><p>Call ahead to confirm directions, office hours and walk-in availability before travelling.</p></aside></div></section>
    <QuickEnquiryForm whatsapp={profile.whatsapp} />
    <section className="qf-contact-next"><div className="container"><div className="eyebrow">HELP US CHECK THE RIGHT SERVICE</div><div className="qf-contact-next-grid"><div><b>1 · Your address</b><span>Locality, landmark and PIN code</span></div><div><b>2 · Your purifier</b><span>Brand and exact model, if known</span></div><div><b>3 · The issue</b><span>Leak, low flow, noise or other need</span></div></div></div></section>
    <PublicFooter />
  </main>;
}
