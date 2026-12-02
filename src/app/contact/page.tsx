import type { Metadata } from 'next';
import { getBusinessProfile } from '@/lib/business-profile';
import { StaticContentPage } from '@/components/static-content-page';
export const metadata: Metadata = { title: 'Contact QuickFix RO Care | Patna', alternates: { canonical: '/contact' }, description: 'Contact QuickFix for RO service enquiries in Patna.' };
export default async function Page() {
  const profile = await getBusinessProfile();
  return <StaticContentPage title="Contact QuickFix" path="/contact" lead="Tell us your full address, purifier brand/model and what help you need. Confirm availability, charges and visit timing before scheduling." sections={[{ heading: 'Call the team', paragraphs: [`Phone: ${profile.phone}`, 'Call to confirm current service availability, charges and visit timing.'] }, { heading: 'WhatsApp', paragraphs: [`WhatsApp: +${profile.whatsapp}`, 'Include your locality, purifier brand/model and a short description of the issue. Do not send payment PINs, passwords or OTPs.'] }, { heading: 'Service area', paragraphs: [profile.address, 'This is a general service-area description, not confirmation that every address or pin code is covered.'] }, { heading: 'Availability', paragraphs: [profile.hours] }]} />;
}
