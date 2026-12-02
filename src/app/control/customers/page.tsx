import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
import { AdminShell } from '@/components/admin-shell';
import { CustomerManager } from './customer-manager';
export const dynamic = 'force-dynamic';
export default async function CustomersPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  let customers: Awaited<ReturnType<typeof prisma.customer.findMany>> = [];
  let error = '';
  try {
    customers = await prisma.customer.findMany({ include: { _count: { select: { orders: true } }, addresses: { orderBy: { createdAt: 'desc' }, take: 1 }, orders: { select: { orderCode: true, total: true, status: true, createdAt: true }, orderBy: { createdAt: 'desc' }, take: 1 } }, orderBy: { updatedAt: 'desc' }, take: 1000 });
  } catch { error = 'Customer table is unavailable. Apply the current Prisma schema and verify the database connection.'; }
  return <AdminShell active="customers"><div className="admin-page-heading"><div><div className="eyebrow">CUSTOMER RELATIONSHIPS · PRIVATE</div><h1>Customers</h1><p>View contact records associated with manually confirmed orders. Service enquiries are managed separately.</p></div></div><CustomerManager initial={JSON.parse(JSON.stringify(customers))} error={error} /></AdminShell>;
}
