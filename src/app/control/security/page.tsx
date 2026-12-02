import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { PasswordForm } from './password-form';
import { AdminShell } from '@/components/admin-shell';
export const dynamic = 'force-dynamic';
export default async function SecurityPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <AdminShell active="security"><div className="admin-page-heading"><div><div className="eyebrow">ACCOUNT SECURITY</div><h1>Security</h1><p>After initial setup, change your password from this signed-in console and maintain your authenticator safely.</p></div></div><section className="admin-panel admin-security-panel"><h2>Change admin password</h2><p>Requires your current password and six-digit authenticator code.</p><PasswordForm /></section></AdminShell>;
}
