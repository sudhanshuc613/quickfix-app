import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { SiteSettingsForm } from './site-settings-form';
import { AdminShell } from '@/components/admin-shell';
export const dynamic = 'force-dynamic';
export default async function SettingsPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <AdminShell active="settings"><div className="admin-page-heading"><div><div className="eyebrow">SITE CONFIGURATION</div><h1>Business profile</h1><p>Update public contact details only with verified business information.</p></div></div><SiteSettingsForm /></AdminShell>;
}
