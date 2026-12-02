import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { AdminShell } from '@/components/admin-shell';
import { SeoForm } from './seo-form';
export const dynamic = 'force-dynamic';
export default async function SeoSettingsPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <AdminShell active="seo"><div className="admin-page-heading"><div><div className="eyebrow">SEARCH APPEARANCE · CONTENT QUALITY</div><h1>SEO settings</h1><p>Manage the site-wide and homepage title/description shown as search metadata fallbacks.</p></div></div><SeoForm /><div className="admin-disclaimer"><b>Keep it factual:</b> Google may rewrite snippets and does not promise indexing or rankings. Do not add fake ratings, prices, addresses, guarantees or service coverage.</div></AdminShell>;
}
