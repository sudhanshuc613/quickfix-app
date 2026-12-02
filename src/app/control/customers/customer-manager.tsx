'use client';
import { useMemo, useState } from 'react';
type Customer = {
  id: string; name: string | null; phone: string; createdAt: string;
  _count: { orders: number };
  addresses: Array<{ line1: string; locality: string; city: string; state: string; pinCode: string }>;
  orders: Array<{ orderCode: string; total: number; status: string; createdAt: string }>;
};
export function CustomerManager({ initial, error }: { initial: Customer[]; error?: string }) {
  const [query, setQuery] = useState('');
  const customers = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? initial.filter((c) => [c.name || '', c.phone, c.addresses[0]?.locality || '', c.orders[0]?.orderCode || ''].some((v) => v.toLowerCase().includes(q))) : initial;
  }, [initial, query]);
  return <>
    <div className="admin-customer-toolbar"><div><span className="admin-kpi-label">PRIVATE CUSTOMER RECORDS</span><h2>{initial.length.toLocaleString('en-IN')} customers</h2></div><input aria-label="Search customers" placeholder="Search name, phone, locality, order…" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
    <div className="dash-notice"><b>Privacy note:</b> This directory contains contacts recorded from confirmed manual orders. Website service enquiries stay separate under Service Enquiries; an enquiry is not automatically treated as a customer or order.</div>
    {error ? <div className="admin-notice admin-notice-error">{error}</div> : customers.length === 0 ? <div className="admin-empty">{initial.length ? 'No matches. Try a different search.' : 'No customer records yet. Records appear after a real confirmed order is entered.'}</div> : <div className="admin-table-wrap"><div className="customer-table-scroll"><table className="admin-table"><thead><tr><th>Customer</th><th>Phone</th><th>Most recent delivery area</th><th>Orders</th><th>Latest order</th><th>Contact</th></tr></thead><tbody>{customers.map((customer) => { const address = customer.addresses[0]; const latest = customer.orders[0]; return <tr key={customer.id}><td><b>{customer.name || 'Name not recorded'}</b><small>Added {new Date(customer.createdAt).toLocaleDateString('en-IN')}</small></td><td>{customer.phone}</td><td>{address ? `${address.locality}, ${address.city}` : '—'}</td><td><span className="customer-order-count">{customer._count.orders}</span></td><td>{latest ? <><b>{latest.orderCode}</b><small>{latest.status} · ₹{latest.total.toLocaleString('en-IN')}</small></> : '—'}</td><td><a className="customer-call" href={`tel:${customer.phone}`}>Call customer</a></td></tr>; })}</tbody></table></div></div>}
  </>;
}
