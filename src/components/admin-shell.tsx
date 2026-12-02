import Link from 'next/link';
import { getAdminSession } from '@/lib/admin-session';
import { AdminLogout } from '@/app/control/dashboard/logout';

const navigation = [
  { id: 'dashboard', label: 'Overview', href: '/control/dashboard', icon: 'OV', group: 'WORKSPACE' },
  { id: 'orders', label: 'Orders', href: '/control/orders', icon: 'OR', group: 'WORKSPACE' },
  { id: 'customers', label: 'Customers', href: '/control/customers', icon: 'CU', group: 'WORKSPACE' },
  { id: 'enquiries', label: 'Service enquiries', href: '/control/service-requests', icon: 'EN', group: 'WORKSPACE' },
  { id: 'products', label: 'Products', href: '/control/products', icon: 'PR', group: 'CATALOG' },
  { id: 'categories', label: 'Categories', href: '/control/categories', icon: 'CA', group: 'CATALOG' },
  { id: 'services', label: 'Services & pricing', href: '/control/services', icon: 'SV', group: 'CATALOG' },
  { id: 'seo', label: 'SEO settings', href: '/control/seo', icon: 'SE', group: 'SITE' },
  { id: 'settings', label: 'Business profile', href: '/control/settings', icon: 'BP', group: 'SITE' },
  { id: 'security', label: 'Security', href: '/control/security', icon: 'SC', group: 'SITE' }
] as const;

export async function AdminShell({ active, children }: { active: string; children: React.ReactNode }) {
  const username = (await getAdminSession()) || 'Owner';
  const groups = ['WORKSPACE', 'CATALOG', 'SITE'] as const;
  return <div className="admin-app-shell">
    <aside className="admin-sidebar">
      <Link className="admin-brand" href="/control/dashboard"><span className="admin-brandmark">Q<span>F</span></span><span><b>quickfix<span>.</span></b><small>OWNER WORKSPACE</small></span></Link>
      <div className="admin-sidebar-rule" />
      <nav className="admin-side-nav" aria-label="Owner navigation">
        {groups.map((group) => <div className="admin-nav-group" key={group}><span className="admin-nav-caption">{group}</span>{navigation.filter((item) => item.group === group).map((item) => <Link key={item.id} href={item.href} className={`admin-nav-item ${active === item.id ? 'is-active' : ''}`} aria-current={active === item.id ? 'page' : undefined}><span className="admin-nav-icon">{item.icon}</span><span>{item.label}</span>{active === item.id && <i />}</Link>)}</div>)}
      </nav>
      <div className="admin-sidebar-bottom"><div className="admin-secure-pill"><span /> Private admin session</div><AdminLogout /></div>
    </aside>
    <div className="admin-main-column">
      <header className="admin-topbar"><div><span className="admin-topbar-kicker">QUICKFIX · OWNER CONSOLE</span><b>Patna operations</b></div><div className="admin-topbar-right"><span className="admin-user-chip"><i>{username.slice(0, 1).toUpperCase()}</i><span>{username}<small>Owner</small></span></span><Link href="/" target="_blank" rel="noreferrer" className="admin-view-site">View live site ↗</Link></div></header>
      <main className="admin-content">{children}<footer className="admin-content-footer"><span>QuickFix Owner Workspace</span><span>Manual order ledger · No online payment is processed here</span></footer></main>
    </div>
  </div>;
}
