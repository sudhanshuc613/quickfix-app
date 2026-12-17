import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getBusinessProfile, telephoneHref } from '@/lib/business-profile';
import { getSiteSeo } from '@/lib/site-seo';
import { PublicHeader, PublicFooter } from '@/components/seo-page';
import { QuickEnquiryForm } from '@/components/quick-enquiry-form';
import { localityPages } from '@/lib/patna-localities';
import { brands } from '@/lib/public-content';

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getSiteSeo();
  return {
    title: seo.homeTitle,
    alternates: { canonical: '/' },
    description: seo.homeDescription,
    openGraph: {
      title: seo.homeTitle,
      description: seo.homeDescription,
      url: '/',
      images: [{ url: '/images/quickfix-home-hero-ai.jpg', width: 1376, height: 768, alt: 'Illustrative RO purifier inspection in an Indian home' }]
    },
    twitter: { card: 'summary_large_image', title: seo.homeTitle, description: seo.homeDescription, images: ['/images/quickfix-home-hero-ai.jpg'] }
  };
}

const popularAreas = ['Raja Bazar', 'Indrapuri', 'Bailey Road', 'Kankarbagh', 'Boring Road', 'Patliputra Colony', 'Rajendra Nagar', 'Danapur'];
const faqs = [
  { q: 'How do I enquire about RO repair in Patna?', a: 'Call or send the enquiry form with your locality, purifier brand/model and the issue. QuickFix will confirm whether a visit is available and explain the next step.' },
  { q: 'Are visit charges and spare parts included in the service price?', a: 'Charges and inclusions depend on the job and purifier. Ask for the current visit charge and an itemised estimate for parts and labour before approving any work.' },
  { q: 'Can you service my purifier brand?', a: 'You can enquire about major purifier brands. Support and parts compatibility depend on the exact model and are confirmed case by case. QuickFix is an independent provider, not a manufacturer-authorised centre.' },
  { q: 'Do you provide same-day service in every Patna locality?', a: 'A same-day visit is not guaranteed. Share the full address and preferred time so the team can confirm current coverage and availability.' }
];

export default async function Home() {
  const profile = await getBusinessProfile();
  const phone = telephoneHref(profile.phone);
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hi QuickFix, I would like to enquire about RO service in Patna. Please confirm availability for my area.')}`;
  const areaLinks = popularAreas.map((name) => localityPages.find((area) => area.name.toLowerCase() === name.toLowerCase())).filter((area): area is NonNullable<typeof area> => Boolean(area));

  return <main className="qf-home">
    <div className="topline"><div className="container topinner"><span>RO purifier service enquiries · Patna, Bihar</span><a className="top-phone" href={phone}>Call QuickFix <b>{profile.phone}</b></a><span className="top-right">Confirm visit availability before scheduling</span></div></div>
    <PublicHeader />

    <section className="qf-hero"><div className="container qf-hero-grid">
      <div className="qf-hero-copy">
        <div className="eyebrow"><span className="pulse" /> LOCAL RO PURIFIER SUPPORT · PATNA</div>
        <h1>RO repair &amp; water purifier service in Patna</h1>
        <p>Need help with a leak, low water flow, filter change or a new installation? Tell us your purifier model and locality. We’ll confirm whether service is available and explain the estimate before you decide.</p>
        <div className="qf-hero-actions"><a className="button button-orange" href={phone}>Call {profile.phone}<span aria-hidden="true">↗</span></a><a className="button qf-button-white" href={wa}>WhatsApp enquiry<span aria-hidden="true">↗</span></a></div>
        <div className="qf-hero-points"><span><b>01</b> Share brand &amp; model</span><span><b>02</b> Confirm coverage &amp; estimate</span><span><b>03</b> Approve work only if you choose</span></div>
      </div>
      <div className="qf-hero-visual"><Image src="/images/quickfix-home-hero-ai.jpg" alt="Illustrative image of a technician inspecting a generic RO purifier at home" fill priority fetchPriority="high" sizes="(max-width: 800px) 100vw, 52vw"/><div className="qf-photo-label">Illustrative image · not a QuickFix job photo</div><a className="qf-image-call" href={phone}><span aria-hidden="true">☎</span><span><small>Speak with QuickFix</small><b>{profile.phone}</b></span><i aria-hidden="true">↗</i></a><div className="qf-hero-watermark" aria-hidden="true">QF</div></div>
    </div><div className="qf-hero-bottom"><div className="container"><span>Independent local service enquiries</span><span>Home &amp; commercial enquiries</span><span>Ask about repair, installation &amp; maintenance</span></div></div></section>

    <QuickEnquiryForm whatsapp={profile.whatsapp} compact />

    <section className="qf-services section" id="services"><div className="container"><div className="qf-section-heading"><div><div className="eyebrow">WHAT DO YOU NEED HELP WITH?</div><h2>Choose an RO service enquiry</h2></div><p>Share the purifier model and problem. The team will confirm the possible scope and charges for your specific job.</p></div>
      <div className="qf-service-grid">
        <Link href="/ro-repair-in-patna" className="qf-service-card qf-service-feature"><span className="qf-service-icon">01</span><small>DIAGNOSIS &amp; REPAIR ENQUIRY</small><h3>RO repair in Patna</h3><p>Leaks, low flow, unusual taste, noise or a purifier that won’t start. Share the symptoms and model to begin an enquiry.</p><b>Explore repair help <span>↗</span></b></Link>
        <Link href="/ro-installation-in-patna" className="qf-service-card"><span className="qf-service-icon qf-cyan">02</span><small>NEW SETUP OR SHIFTING</small><h3>RO installation</h3><p>Ask about installation, removal or reinstallation. Confirm the fittings, site requirements and estimate before the visit.</p><b>Installation details <span>↗</span></b></Link>
        <Link href="/ro-filter-replacement-in-patna" className="qf-service-card"><span className="qf-service-icon qf-green">03</span><small>MODEL-CHECKED PARTS</small><h3>Filter replacement</h3><p>Filters differ by model. Send the product label or exact model so compatibility and part availability can be checked.</p><b>Check a filter <span>↗</span></b></Link>
        <Link href="/ro-amc-in-patna" className="qf-service-card"><span className="qf-service-icon qf-amber">04</span><small>MAINTENANCE OPTIONS</small><h3>AMC &amp; maintenance</h3><p>Ask about available maintenance options. Review visits, inclusions, exclusions and renewal terms in writing.</p><b>Maintenance details <span>↗</span></b></Link>
        <Link href="/commercial-ro-service-in-patna" className="qf-service-card"><span className="qf-service-icon qf-violet">05</span><small>OFFICE &amp; COMMERCIAL SYSTEMS</small><h3>Commercial RO enquiry</h3><p>Share system type, capacity, water source and site address. Some estimates may need a site assessment.</p><b>Commercial service <span>↗</span></b></Link>
        <Link href="/shop" className="qf-service-card"><span className="qf-service-icon qf-blue">06</span><small>PARTS COMPATIBILITY</small><h3>RO spare parts</h3><p>Browse catalogue items and ask about compatibility. Stock, final price and availability must be confirmed before purchase.</p><b>Browse parts <span>↗</span></b></Link>
      </div>
    </div></section>

    <section className="qf-process"><div className="container qf-process-grid"><div className="qf-process-image"><Image src="/images/quickfix-ro-diagnosis-ai.jpg" alt="Illustrative RO purifier and water TDS check at a kitchen counter" fill sizes="(max-width: 800px) 100vw, 48vw"/><span>Illustrative diagnostic scene · model and readings vary by job</span></div><div className="qf-process-copy"><div className="eyebrow">A CLEAR WAY TO START</div><h2>Know the estimate before work begins.</h2><p>Every purifier and service request is different. A clear enquiry helps the team check your address, model and issue before a visit is discussed.</p><ol><li><span>01</span><div><b>Tell us what’s happening</b><small>Share the locality, purifier model and symptoms or service needed.</small></div></li><li><span>02</span><div><b>Confirm scope &amp; charges</b><small>Ask for the visit charge, parts/labour estimate and available time window.</small></div></li><li><span>03</span><div><b>Decide before repair</b><small>Review the estimate and job terms before authorising any work.</small></div></li></ol><Link className="qf-text-link" href="/faq">Read service questions <span>→</span></Link></div></div></section>

    <section className="qf-models"><div className="container qf-model-grid"><div><div className="eyebrow">PURIFIER BRAND &amp; MODEL CHECK</div><h2>Brand name helps. The exact model matters.</h2><p>Purifiers from the same brand may use different filters and components. Send a model-label photo so the team can check support and compatibility. QuickFix is independent and does not claim manufacturer authorisation.</p><div className="qf-brand-list">{brands.slice(0, 8).map((brand) => <Link key={brand.slug} href={`/brands/${brand.slug}`}>{brand.name}<span>↗</span></Link>)}</div><Link className="qf-text-link" href="/brands">See brand enquiry guides <span>→</span></Link></div><div className="qf-parts-image"><Image src="/images/quickfix-ro-parts-ai.jpg" alt="Illustrative unbranded RO filters and purifier fittings for compatibility enquiry" fill sizes="(max-width: 800px) 100vw, 44vw"/><span>Illustrative parts only · not a stock or product promise</span></div></div></section>

    <section className="qf-areas"><div className="container"><div className="qf-section-heading"><div><div className="eyebrow">PATNA ADDRESS CHECK</div><h2>Tell us your locality first</h2></div><p>These locality names help start an enquiry. Ask the team to confirm service coverage for your complete address; no area or response time is guaranteed.</p></div><div className="qf-area-chips">{areaLinks.map((area) => <Link key={area.slug} href={`/areas/${area.slug}`}>{area.name}<span>↗</span></Link>)}<Link className="qf-area-all" href="/areas">Browse area guides <span>→</span></Link></div></div></section>

    <section className="qf-faq"><div className="container qf-faq-grid"><div><div className="eyebrow">QUICK ANSWERS</div><h2>Before you contact us</h2><p>For exact availability or a quote, send the full address and purifier model. The website enquiry is not a confirmed appointment.</p><Link className="qf-text-link" href="/faq">More FAQs <span>→</span></Link></div><div className="faq-list">{faqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></div></section>

    <section className="qf-office"><div className="container qf-office-card"><div><div className="eyebrow">QUICKFIX · PATNA</div><h2>Contact or visit the office</h2><p>Call before travelling so the team can confirm someone is available at the office.</p><address>{profile.address}</address><div className="qf-office-actions"><a className="button button-orange" href={phone}>Call {profile.phone}</a><Link className="button qf-button-white" href="/contact">Contact details</Link></div></div><div className="qf-office-pin"><span aria-hidden="true">⌖</span><b>Patna office</b><small>Call ahead to confirm the office is open before you travel.</small><a href={phone}>Call before visiting ↗</a></div></div></section>

    <footer className="qf-home-footer"><div className="container"><div className="qf-footer-cta"><div><div className="eyebrow">NEED HELP WITH YOUR PURIFIER?</div><h2>Start with a quick, clear enquiry.</h2><p>Call or WhatsApp to confirm address availability, visit timing and the estimate.</p></div><div><a className="button button-orange" href={wa}>WhatsApp QuickFix <span>↗</span></a><a className="qf-footer-call" href={phone}>or call {profile.phone}</a></div></div><div className="qf-footer-links"><Link href="/ro-service-in-patna">RO service in Patna</Link><Link href="/ro-repair-in-patna">RO repair</Link><Link href="/ro-installation-in-patna">Installation</Link><Link href="/ro-filter-replacement-in-patna">Filter replacement</Link><Link href="/ro-amc-in-patna">AMC &amp; maintenance</Link><Link href="/contact">Contact</Link></div></div></footer>
    <PublicFooter />
  </main>;
}
