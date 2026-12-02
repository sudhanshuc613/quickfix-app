import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
import { AdminShell } from '@/components/admin-shell';

export const dynamic = 'force-dynamic';
export default async function Dashboard() {
  const username = await getAdminSession();
  if (!username) redirect('/control/login');
  let stats = { orders: 0, customers: 0, products: 0, enquiries: 0, newEnquiries: 0, lowStock: 0 };
  let recentRequests: Array<{ id: string; name: string; service: string; locality: string; status: string; createdAt: Date }> = [];
  let recentOrders: Array<{ id: string; orderCode: string; total: number; status: string; paymentStatus: string; createdAt: Date; customer: { name: string | null; phone: string } }> = [];
  let dbReady = true;
  try {
    const [orders, customers, products, enquiries, newEnquiries, lowStock, requests, recent] = await Promise.all([
      prisma.order.count({ where: { status: { notIn: ['CANCELLED', 'RETURNED'] } } }),
      prisma.customer.count(),
      prisma.product.count({ where: { status: 'PUBLISHED' } }),
      prisma.serviceRequest.count(),
      prisma.serviceRequest.count({ where: { status: 'NEW' } }),
      prisma.product.count({ where: { status: 'PUBLISHED', stock: { lte: 5 } } }),
      prisma.serviceRequest.findMany({ take: 5, orderBy: { createdAt: 'desc' }, select: { id: true, name: true, service: true, locality: true, status: true, createdAt: true } }),
      prisma.order.findMany({ take: 5, orderBy: { createdAt: 'desc' }, include: { customer: { select: { name: true, phone: true } } } })
    ]);
    stats = { orders, customers, products, enquiries, newEnquiries, lowStock };
    recentRequests = requests; recentOrders = recent;
  } catch { dbReady = false; }

  return <AdminShell active="dashboard"><div className="admin-welcome-row"><div><div className="eyebrow">QUICKFIX · PATNA OPERATIONS</div><h1>Good to see you, {username}.</h1><p>Your private workspace for catalog, enquiries and confirmed manual sales.</p></div><Link className="admin-primary-action" href="/control/orders">＋ Record a sale</Link></div>
    {!dbReady && <div className="admin-alert"><b>Database needs attention</b><span>Connect the production database and apply the current Prisma schema to load live records.</span></div>}
    <div className="admin-metric-grid"><Link href="/control/orders" className="admin-metric-card"><span className="metric-icon metric-purple">OR</span><span className="metric-label">Open orders</span><b>{stats.orders}</b><small>Confirmed sales · track status</small></Link><Link href="/control/customers" className="admin-metric-card"><span className="metric-icon metric-blue">CU</span><span className="metric-label">Customers</span><b>{stats.customers}</b><small>Contacts linked to recorded orders</small></Link><Link href="/control/products" className="admin-metric-card"><span className="metric-icon metric-green">PR</span><span className="metric-label">Published products</span><b>{stats.products}</b><small>{stats.lowStock} low-stock alerts</small></Link><Link href="/control/service-requests" className="admin-metric-card"><span className="metric-icon metric-amber">EN</span><span className="metric-label">New enquiries</span><b>{stats.newEnquiries}</b><small>{stats.enquiries} total service requests</small></Link></div>
    <div className="admin-dashboard-grid"><section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-kpi-label">LATEST ACTIVITY</span><h2>Recent confirmed sales</h2></div><Link href="/control/orders">All orders →</Link></div>{recentOrders.length ? <div className="admin-activity-list">{recentOrders.map((order) => <Link className="admin-activity-row" href="/control/orders" key={order.id}><span className="activity-avatar">OR</span><span className="activity-copy"><b>{order.orderCode} · {order.customer.name || order.customer.phone}</b><small>{new Date(order.createdAt).toLocaleDateString('en-IN')} · {order.status} · payment {order.paymentStatus}</small></span><strong>₹{order.total.toLocaleString('en-IN')}</strong></Link>)}</div> : <div className="admin-panel-empty">No manual orders recorded yet.<Link href="/control/orders">Record a customer-confirmed sale</Link></div>}</section>
      <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-kpi-label">CUSTOMER FOLLOW-UP</span><h2>Recent service enquiries</h2></div><Link href="/control/service-requests">Open enquiries →</Link></div>{recentRequests.length ? <div className="admin-activity-list">{recentRequests.map((request) => <Link className="admin-activity-row" href="/control/service-requests" key={request.id}><span className="activity-avatar activity-enquiry">EN</span><span className="activity-copy"><b>{request.name} · {request.service}</b><small>{request.locality} · {new Date(request.createdAt).toLocaleDateString('en-IN')}</small></span><span className={`admin-status-mini status-${request.status.toLowerCase()}`}>{request.status}</span></Link>)}</div> : <div className="admin-panel-empty">No service enquiries yet. They appear here after database setup and customer submission.</div>}</section>
    </div>
    <div className="admin-shortcut-grid"><Link href="/control/products"><span>01</span><div><b>Manage catalog</b><small>Photos, specs, SEO and inventory</small></div><i>↗</i></Link><Link href="/control/seo"><span>02</span><div><b>Search appearance</b><small>Homepage titles and descriptions</small></div><i>↗</i></Link><Link href="/control/settings"><span>03</span><div><b>Business profile</b><small>Verified contact and service details</small></div><i>↗</i></Link><Link href="/control/services"><span>04</span><div><b>Service menu</b><small>Enable services and owner-approved rates</small></div><i>↗</i></Link></div>
    <div className="admin-disclaimer"><b>Important:</b> Website service requests are enquiries, not bookings or paid orders. Online checkout and payment processing are not enabled. Manual orders should be entered only after the customer confirms the sale; mark payment paid only after verifying it.</div>
  </AdminShell>;
}
