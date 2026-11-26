import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { AdminLogout } from '../dashboard/logout';
import { ServiceManager } from './service-manager';
export const dynamic = 'force-dynamic';
export default async function ServicesAdminPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <main className="dashboard"><header className="dash-head"><Link className="brand" href="/control/dashboard"><span className="brandmark">Q<span>F</span></span><span>quickfix<span className="branddot">.</span><small>OWNER CONSOLE</small></span></Link><nav className="admin-nav"><Link href="/control/dashboard">Dashboard</Link><Link href="/control/service-requests">Enquiries</Link><Link href="/control/services">Services & pricing</Link><Link href="/control/products">Products</Link><Link href="/control/categories">Categories</Link><Link href="/control/settings">Settings</Link><Link href="/control/security">Security</Link></nav><AdminLogout /></header><section className="dash-main admin-main-wide"><div className="eyebrow">OWNER-APPROVED SERVICE MENU</div><h1>Services & pricing</h1><p>Control which service cards are public and set only prices you have verified. Price changes are recorded in the admin audit log.</p><ServiceManager /></section></main>;
}
