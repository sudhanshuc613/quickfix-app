import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { AdminShell } from '@/components/admin-shell';
import { OrderManager } from './order-manager';
export const dynamic = 'force-dynamic';
export default async function OrdersPage() {
  if (!(await getAdminSession())) redirect('/control/login');
  return <AdminShell active="orders"><div className="admin-page-heading"><div><div className="eyebrow">FULFILMENT · MANUAL SALES</div><h1>Orders</h1><p>Record only customer-confirmed sales received by phone or WhatsApp. Website enquiries are not orders.</p></div><div className="admin-page-heading-actions"><span className="admin-live-badge"><i /> Manual tracking</span></div></div><OrderManager /></AdminShell>;
}
