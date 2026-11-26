'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { localityPages } from '@/lib/patna-localities';

type Props = { whatsapp: string; initialService?: string; initialLocality?: string; initialModel?: string; compact?: boolean };
const serviceOptions = ['RO repair / fault diagnosis', 'Routine service / filter check', 'Filter or membrane replacement', 'New RO installation', 'Uninstallation / shifting', 'AMC / maintenance enquiry', 'Commercial RO / plant enquiry'];
function matchService(initial: string) {
  const value = initial.toLowerCase();
  if (value.includes('repair')) return serviceOptions[0];
  if (value.includes('uninstall') || value.includes('shift')) return serviceOptions[4];
  if (value.includes('install')) return serviceOptions[3];
  if (value.includes('filter') || value.includes('membrane')) return serviceOptions[2];
  if (value.includes('amc') || value.includes('maint')) return serviceOptions[5];
  if (value.includes('commercial')) return serviceOptions[6];
  return '';
}

export function QuickEnquiryForm({ whatsapp, initialService = '', initialLocality = '', initialModel = '', compact = false }: Props) {
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');
  const [waLink, setWaLink] = useState('');
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setBusy(true);
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      name: String(form.get('name') || '').trim(), phone: String(form.get('phone') || '').trim(),
      locality: String(form.get('locality') || ''), service: String(form.get('service') || ''),
      model: String(form.get('model') || '').trim(), details: String(form.get('details') || '').trim(),
      preferredAt: String(form.get('preferredAt') || '').trim(), sourcePath: window.location.pathname,
      consent: form.get('consent') === 'on', website: String(form.get('website') || '')
    };
    const message = [`Hello QuickFix, I have a service enquiry.`, `Name: ${payload.name}`, `Contact: ${payload.phone}`, `Area: ${payload.locality}, Patna`, `Service: ${payload.service}`, `Purifier brand/model: ${payload.model || 'Not sure'}`, `Issue/details: ${payload.details || 'Please contact me to discuss'}`, `Preferred time: ${payload.preferredAt || 'Please discuss'}`, `Please confirm address availability, visit fee, estimate and warranty before scheduling.`].join('\n');
    setWaLink(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`);
    try {
      const response = await fetch('/api/service-requests', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) setError(result.error || 'Could not save the enquiry. You can still message QuickFix.');
      else { setReference(result.reference || 'received'); formElement.reset(); }
    } catch { setError('Could not connect to the request form. You can still message QuickFix.'); }
    finally { setBusy(false); }
  }
  return <section id="quick-enquiry" className={`quick-enquiry ${compact ? 'quick-enquiry-compact' : ''}`}><div className="container quick-enquiry-grid"><div className="quick-enquiry-intro"><div className="eyebrow">QUICK SERVICE ENQUIRY · PATNA</div><h2>Tell us what your purifier needs.</h2><p>Send your details for a follow-up. A team member must confirm your appointment separately.</p><div className="enquiry-note">This form records a service enquiry only. No payment is collected, and no visit is scheduled until QuickFix confirms it with you.</div></div><form className="quick-enquiry-form" onSubmit={submit}><div className="quick-form-grid"><label>Your name<input name="name" required minLength={2} maxLength={80} autoComplete="name" placeholder="Name" /></label><label>Mobile number<input name="phone" type="tel" required minLength={10} maxLength={16} inputMode="tel" autoComplete="tel" placeholder="10-digit phone" /></label><label>Patna locality<select name="locality" required defaultValue={initialLocality || ''}><option value="" disabled>Select area</option>{localityPages.map((area) => <option key={area.slug} value={area.name}>{area.name}</option>)}</select></label><label>What do you need?<select name="service" required defaultValue={matchService(initialService)}><option value="" disabled>Select service</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label className="quick-form-wide">RO brand & model (if known)<input name="model" maxLength={150} defaultValue={initialModel} placeholder="e.g. Kent Grand Plus / not sure" /></label><label className="quick-form-wide">Issue or visit details<textarea name="details" rows={3} maxLength={700} placeholder="Leak, low flow, installation, preferred day/time…" /></label><label className="quick-form-wide">Preferred day/time (optional)<input name="preferredAt" maxLength={120} placeholder="For example, weekday afternoon" /></label><label className="form-trap" aria-hidden="true">Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label><label className="quick-consent"><input name="consent" type="checkbox" required /><span>I agree that QuickFix may use these details to respond to this enquiry. See the <Link href="/privacy-policy">privacy notice</Link>. Do not enter OTPs, passwords or payment PINs.</span></label></div><button className="button button-orange" type="submit" disabled={busy}>{busy ? 'Sending enquiry…' : 'Send service enquiry'} <span>→</span></button>{error && <p role="alert" className="quick-form-error">{error}</p>}{reference && <div role="status" className="quick-form-success"><b>Enquiry received · {reference}</b><span>This is not a confirmed booking. QuickFix must contact you to confirm the visit.</span></div>}{waLink && <a className="quick-form-whatsapp" href={waLink} target="_blank" rel="noreferrer">{reference ? 'Also send details on WhatsApp' : 'Continue with WhatsApp instead'} →</a>}</form></div></section>;
}
