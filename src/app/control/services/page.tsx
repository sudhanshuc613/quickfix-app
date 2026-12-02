import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { ServiceManager } from './service-manager';
import { AdminShell } from '@/components/admin-shell';
export const dynamic = 'force-dynamic';
export default async function ServicesAdminPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <AdminShell active="services"><div className="admin-page-heading"><div><div className="eyebrow">OWNER-APPROVED SERVICE MENU</div><h1>Services & pricing</h1><p>Control public service cards and show prices only after verifying them.</p></div></div><ServiceManager /></AdminShell>;
}
