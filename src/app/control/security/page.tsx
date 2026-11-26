import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { AdminLogout } from '../dashboard/logout';
import { PasswordForm } from './password-form';
export const dynamic = 'force-dynamic';
export default async function SecurityPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <main className="dashboard"><header className="dash-head"><Link className="brand" href="/control/dashboard"><span className="brandmark">Q<span>F</span></span><span>quickfix<span className="branddot">.</span><small>OWNER CONSOLE</small></span></Link><nav className="admin-nav"><Link href="/control/dashboard">Dashboard</Link><Link href="/control/service-requests">Enquiries</Link><Link href="/control/services">Services & pricing</Link><Link href="/control/products">Products</Link><Link href="/control/categories">Categories</Link><Link href="/control/settings">Settings</Link><Link href="/control/security">Security</Link></nav><AdminLogout /></header><section className="dash-main admin-main-wide"><div className="eyebrow">ACCOUNT SECURITY</div><h1>Change admin password</h1><p>Confirm with your current password and authenticator code. Changing a password does not create or reveal a password for you.</p><PasswordForm /></section></main>;
}
