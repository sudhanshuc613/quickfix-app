import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
import { AdminLogout } from '../dashboard/logout';
import { RequestManager } from './request-manager';
export const dynamic = 'force-dynamic';
export default async function ServiceRequestsPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  let initial: Awaited<ReturnType<typeof prisma.serviceRequest.findMany>> = [];
  let counts: Record<string, number> = {};
  let dbReady = true;
  try {
    const [rows, grouped] = await Promise.all([prisma.serviceRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 200 }), prisma.serviceRequest.groupBy({ by: ['status'], _count: { _all: true } })]);
    initial = rows; counts = Object.fromEntries(grouped.map((row) => [row.status, row._count._all]));
  } catch { dbReady = false; }
  return <main className="dashboard"><header className="dash-head"><Link className="brand" href="/"><span className="brandmark">Q<span>F</span></span><span>quickfix<span className="branddot">.</span><small>OWNER CONSOLE</small></span></Link><nav className="admin-nav"><Link href="/control/dashboard">Dashboard</Link><Link href="/control/services">Services & pricing</Link><Link href="/control/service-requests">Enquiries</Link><Link href="/control/products">Products</Link><Link href="/control/categories">Categories</Link><Link href="/control/settings">Settings</Link><Link href="/control/security">Security</Link></nav><AdminLogout /></header><section className="dash-main admin-main-wide"><div className="eyebrow">CUSTOMER FOLLOW-UP · PRIVATE</div><h1>Service enquiries</h1><p>Only a submitted enquiry appears here. It is not a confirmed appointment—call the customer and record the next step.</p>{!dbReady && <div className="dash-notice"><b>Database setup required</b><br/>Connect the private database and apply the latest Prisma schema using the setup guide. Existing schema changes are not automatically applied to a live database.</div>}<RequestManager initial={JSON.parse(JSON.stringify(initial))} counts={counts} /></section></main>;
}
