import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
import { RequestManager } from './request-manager';
import { AdminShell } from '@/components/admin-shell';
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
  return <AdminShell active="enquiries"><div className="admin-page-heading"><div><div className="eyebrow">CUSTOMER FOLLOW-UP · PRIVATE</div><h1>Service enquiries</h1><p>Review requests and call customers to confirm coverage, charges and availability. Enquiries are not appointments.</p></div></div>{!dbReady && <div className="admin-alert"><b>Database setup required</b><span>Connect the database and apply the current Prisma schema.</span></div>}<RequestManager initial={JSON.parse(JSON.stringify(initial))} counts={counts} /></AdminShell>;
}
