import Image from 'next/image';
import Link from 'next/link';
import { localityPages } from '@/lib/patna-localities';
import { getBusinessProfile } from '@/lib/business-profile';
import { brands } from '@/lib/public-content';
import { FloatingContact, PublicHeader } from '@/components/seo-page';
import { QuickEnquiryForm } from '@/components/quick-enquiry-form';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'RO Repair & Service in Patna | QuickFix RO Care', alternates: { canonical: '/' }, description: 'Enquire about RO repair, installation, filter replacement and maintenance in Patna. Call QuickFix at +91 96612 88308 to check availability and estimates.', openGraph: { title: 'RO Repair & Service in Patna | QuickFix RO Care', description: 'Enquire about RO repair, installation, filter replacement and maintenance in Patna. Call QuickFix at +91 96612 88308 to check availability and estimates.', url: '/', images: ['/images/quickfix-hero-water-purifier.jpg'] }, twitter: { card: 'summary_large_image', title: 'RO Repair & Service in Patna | QuickFix RO Care', description: 'Enquire about RO repair, installation, filter replacement and maintenance in Patna.' } };


export default async function Home() {
  const profile = await getBusinessProfile();
  const wa = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hi QuickFix, I need RO service in Patna.')}`;
  const phoneLink = `tel:${profile.phone.replace(/[^+\d]/g, '')}`;
  return <main>
    <div className="topline"><div className="container topinner"><span>Patna, Bihar · Home & Commercial RO Care</span><a className="top-phone" href={phoneLink} aria-label={`Call QuickFix at ${profile.phone}`}>☎ <span>Call QuickFix</span> <b>{profile.phone}</b></a><span className="top-right">{profile.hours}</span></div></div>
    <PublicHeader />

    <section className="hero"><div className="container hero-grid">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse"></span> RO SERVICE ENQUIRIES · PATNA</div>
        <h1>RO care in Patna.<br/><span>Made simpler.</span></h1>
        <p className="hero-lede">Request RO repair, installation or maintenance in Patna. The team will confirm availability, estimate and parts before work begins.</p>
        <div className="hero-actions"><a className="button button-orange" href={wa}>Request a service <span>→</span></a><a className="button button-light" href={phoneLink}>Call our team</a><Link className="button button-light" href="/shop">Shop parts</Link></div>
        <div className="proof"><span className="proof-mark">✓</span><div><b>Local service enquiries</b><small>Confirm availability for your address</small></div></div>
      </div>
      <div className="hero-art hero-photo"><Image src="/images/quickfix-hero-water-purifier.jpg" alt="Illustrative RO water purifier service scene" fill priority sizes="(max-width: 800px) 100vw, 48vw" className="hero-photo-img"/><div className="hero-photo-badge"><span>✓</span><div><b>Home RO care</b><small>Repair · setup · maintenance</small></div></div><div className="hero-photo-caption">ILLUSTRATIVE IMAGE · LOCAL ENQUIRIES · PATNA</div></div>
    </div><div className="hero-wave"></div></section>

    <QuickEnquiryForm whatsapp={profile.whatsapp} compact />

    <section className="trustbar"><div className="container trustgrid"><div><strong>01</strong><span><b>Service enquiries</b><small>Confirm area availability</small></span></div><div><strong>02</strong><span><b>Estimate first</b><small>Approve work after quote</small></span></div><div><strong>03</strong><span><b>Model compatibility</b><small>Confirm parts before fitting</small></span></div><div><strong>04</strong><span><b>Major brands</b><small>Support depends on model</small></span></div></div></section>

    <section className="visual-care"><div className="container visual-care-grid"><div className="visual-care-photo"><Image src="/images/ro-service-technician-patna.jpg" alt="Illustrative RO purifier inspection scene" fill sizes="(max-width: 800px) 100vw, 48vw"/><span>RO REPAIR & SERVICE ENQUIRIES</span></div><div className="visual-care-copy"><div className="eyebrow">A SIMPLE, TRANSPARENT START</div><h2>Know what to ask before a purifier visit.</h2><p>Tell us the locality, purifier brand/model and the issue. Ask for the visit charge, parts and warranty terms before authorising work.</p><div className="visual-care-points"><span>01 · Share your model</span><span>02 · Confirm coverage & estimate</span><span>03 · Approve before work starts</span></div><Link className="textlink" href="/ro-service-in-patna">How service enquiries work <span>→</span></Link></div></div></section>

    <section id="services" className="section services"><div className="container"><div className="section-head"><div><div className="eyebrow">HOW CAN WE HELP?</div><h2>Common RO service enquiries.</h2></div><p>Enquire about repair, installation, filter care and maintenance. Final scope depends on your model and address.</p></div><div className="service-cards">
      <article className="service-card featured"><div className="card-icon">⌁</div><span className="card-tag">REPAIR ENQUIRY</span><h3>RO repair</h3><p>Leaks, low flow, unusual taste or a unit that will not start. Share the symptoms and model for a diagnosis enquiry.</p><a href="/ro-repair-in-patna">Repair details <b>↗</b></a></article>
      <article className="service-card"><div className="card-icon aqua">◉</div><h3>Installation</h3><p>Enquire about a new purifier setup, shifting or re-installation. Confirm the job scope and material needs first.</p><a href="/ro-installation-in-patna">Installation details <b>↗</b></a></article>
      <article className="service-card"><div className="card-icon green">✳</div><h3>AMC & maintenance</h3><p>Enquire about a maintenance plan; confirm visits, included labour, parts and exclusions in writing.</p><a href="/ro-amc-in-patna">Maintenance details <b>↗</b></a></article>
      <article className="service-card"><div className="card-icon aqua">◌</div><h3>Filter replacement</h3><p>Share the purifier model so compatible filters or membranes can be checked before a quote.</p><a href="/ro-filter-replacement-in-patna">Filter enquiry <b>↗</b></a></article>
      <article className="service-card"><div className="card-icon sand">↘</div><h3>Uninstallation</h3><p>Ask about safe purifier removal before moving, renovation or disposal.</p><a href="/ro-uninstallation-in-patna">Removal details <b>↗</b></a></article>
      <article className="service-card"><div className="card-icon sand">▦</div><h3>RO spare parts</h3><p>Need a membrane, pump or filter? Talk to us about compatible parts for your model.</p><a href="/shop">Browse parts <b>↗</b></a></article>
    </div></div></section>

    <section className="brand-directory"><div className="container"><div className="eyebrow">PURIFIER BRAND ENQUIRIES</div><div className="brand-directory-head"><h2>Service enquiries for major RO brands.</h2><p>Share the exact model so compatibility and availability can be confirmed.</p></div><div className="brand-pills">{brands.map((brand) => <Link key={brand.slug} href={`/brands/${brand.slug}`}>{brand.name}<span>↗</span></Link>)}</div></div></section>

    <section className="areas-directory"><div className="container"><div className="section-head"><div><div className="eyebrow">SERVICE AREA LOOKUP</div><h2>RO help enquiries across Patna.</h2></div><p>Pick your locality to see what details to share. The team confirms visit availability for each address.</p></div><div className="area-link-grid">{localityPages.slice(0, 20).map((area) => <Link key={area.slug} href={`/areas/${area.slug}`}>RO service in {area.name}<span>↗</span></Link>)}</div><p className="area-note"><Link className="textlink" href="/areas">Explore all {localityPages.length} locality guides →</Link><br/>Locality pages are enquiry guides, not a promise of technician coverage or response time. Confirm your exact address before booking.</p></div></section>

    <section className="parts-visual"><div className="container parts-visual-grid"><div><div className="eyebrow">SPARE PARTS ENQUIRIES</div><h2>Check fitment before ordering a part.</h2><p>Illustrative parts image only; actual products vary. Send the purifier brand and model, plus a photo of the old component. Price, stock and compatibility need confirmation before purchase.</p><Link className="button button-light" href="/shop">Browse published parts <span>→</span></Link></div><div className="parts-visual-image"><Image src="/images/ro-spare-parts-flatlay.jpg" alt="Illustrative assortment of RO purifier filters, pump and fittings" fill sizes="(max-width: 800px) 100vw, 48vw"/></div></div></section>

    <section id="why-us" className="promise"><div className="container promise-grid"><div><div className="eyebrow">THE QUICKFIX PROMISE</div><h2>Good service should<br/>feel simple.</h2><p>We aim to explain the reported issue, estimate and service terms before work is approved.</p><a className="textlink" href={wa}>Speak to our team <span>→</span></a></div><div className="promise-points"><div><span>01</span><p><b>We explain before we repair</b><small>Understand the issue and estimate before work begins.</small></p></div><div><span>02</span><p><b>Brand and model enquiry</b><small>Support and parts compatibility are checked case by case.</small></p></div><div><span>03</span><p><b>Patna address check</b><small>Confirm visit coverage and availability for your exact address.</small></p></div></div></div></section>

    <section className="cta"><div className="container cta-inner"><div><div className="eyebrow">READY WHEN YOU ARE</div><h2>Let's get your RO back<br/>to its best.</h2></div><div className="cta-actions"><a className="button button-orange" href={wa}>WhatsApp QuickFix <span>→</span></a><a className="cta-call" href={phoneLink}>or call {profile.phone}</a></div><div className="cta-drops">◌</div></div></section>

    <footer id="contact"><div className="container footer-main"><div className="footer-brand"><Link className="brand brand-white" href="/"><span className="brandmark">Q<span>F</span></span><span>quickfix<span className="branddot">.</span><small>RO CARE · PATNA</small></span></Link><p>RO repair, installation and spare-parts enquiries for Patna.</p></div><div><b>Explore</b><a href="#services">Our services</a><a href="/shop">Shop parts</a><a href="/ro-repair-in-patna">RO repair</a><a href="/commercial-ro-service-in-patna">Commercial RO</a><a href="/areas">Patna service areas</a><a href="/brands/kent-ro-service-patna">Brand enquiries</a><a href="/faq">FAQs</a><a href="/about">About QuickFix</a><a href="/privacy-policy">Privacy policy</a><a href="/terms">Terms</a><a href="/refund-policy">Refund policy</a><a href="/shipping-policy">Shipping policy</a><a href="/warranty-policy">Warranty policy</a><a href={wa}>WhatsApp support</a></div><div><b>Get in touch</b><a href={phoneLink}>{profile.phone}</a><span>{profile.address}</span><span>{profile.hours}</span></div><div className="footer-note"><span className="footer-shield">✓</span><p><b>Clear service information.</b><br/>Confirm availability, pricing and scope before approving work.</p></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span><span>Built for Patna, Bihar <i>♥</i></span></div></footer>
    <FloatingContact />
  </main>;
}
