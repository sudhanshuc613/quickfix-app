'use client';

import { FormEvent, useCallback, useEffect, useState } from 'react';

type Product = { id: string; name: string; sku: string; price: number; stock: number };
type Line = { productId: string; quantity: string };
type Order = {
  id: string; orderCode: string; status: string; paymentStatus: string; subtotal: number; shipping: number; total: number; adminNote: string; createdAt: string;
  customer: { name: string | null; phone: string };
  address: { line1: string; locality: string; city: string; state: string; pinCode: string };
  items: Array<{ id: string; productId: string; quantity: number; unitPrice: number; product: { name: string; sku: string; imageUrl: string | null } }>;
};
const orderStatuses = ['PLACED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURNED'];
const paymentStatuses = ['PENDING', 'PAID', 'FAILED', 'REFUNDED'];
const rupees = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export function OrderManager() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [lines, setLines] = useState<Line[]>([{ productId: '', quantity: '1' }]);
  const [filter, setFilter] = useState('ALL');
  const [message, setMessage] = useState('Loading orders…');
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState('');
  const [shipping, setShipping] = useState('0');
  const [confirmedSale, setConfirmedSale] = useState(false);
  const [noteById, setNoteById] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    try {
      const response = await fetch('/api/admin/orders', { cache: 'no-store' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load orders.');
      setOrders(data.orders); setProducts(data.products); setMessage('');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not load orders.'); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  function setLine(index: number, patch: Partial<Line>) { setLines((current) => current.map((line, i) => i === index ? { ...line, ...patch } : line)); }
  const subtotal = lines.reduce((sum, line) => {
    const product = products.find((item) => item.id === line.productId);
    return sum + (product?.price || 0) * Math.max(0, Number(line.quantity) || 0);
  }, 0);

  async function createOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('');
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      customerName: String(form.get('customerName') || ''), phone: String(form.get('phone') || ''),
      addressLine1: String(form.get('addressLine1') || ''), locality: String(form.get('locality') || ''),
      state: String(form.get('state') || 'Bihar'), pinCode: String(form.get('pinCode') || ''),
      shipping: Number(shipping), adminNote: String(form.get('adminNote') || ''), confirmedSale,
      items: lines.map((line) => ({ productId: line.productId, quantity: Number(line.quantity) }))
    };
    try {
      const response = await fetch('/api/admin/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not create order.');
      formElement.reset(); setLines([{ productId: '', quantity: '1' }]); setShipping('0'); setConfirmedSale(false);
      setMessage(`Manual order ${data.order.orderCode} recorded. Payment remains pending until you verify it.`); await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not create order.'); }
    finally { setBusy(false); }
  }

  async function saveOrder(order: Order) {
    setSaving(order.id); setMessage('');
    const form = document.querySelector<HTMLFormElement>(`[data-order-form="${order.id}"]`);
    const data = new FormData(form || undefined);
    try {
      const response = await fetch(`/api/admin/orders/${order.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: data.get('status') || order.status, paymentStatus: data.get('paymentStatus') || order.paymentStatus, adminNote: noteById[order.id] ?? order.adminNote }) });
      const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Could not update order.');
      setMessage(`Order ${order.orderCode} updated.`); await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not update order.'); }
    finally { setSaving(''); }
  }

  const shown = filter === 'ALL' ? orders : orders.filter((order) => order.status === filter);
  return <>
    {message && <div className={`admin-notice ${message.includes('Could not') || message.includes('not ready') ? 'admin-notice-error' : ''}`} role="status">{message}</div>}
    <div className="admin-order-intro"><div><span className="admin-kpi-label">MANUAL SALES LEDGER</span><h2>Record a confirmed sale</h2><p>Use only after a customer confirms the purchase. This does not create a website checkout or collect payment.</p></div><span className="admin-order-badge">Payment starts as pending</span></div>
    <form className="product-form order-create-form" onSubmit={createOrder}>
      <div className="product-form-grid"><label>Customer name<input name="customerName" required minLength={2} maxLength={120} /></label><label>Phone<input name="phone" type="tel" required maxLength={24} placeholder="Customer contact" /></label><label className="full-field">Delivery address<input name="addressLine1" required minLength={4} maxLength={240} placeholder="House, street, area" /></label><label>Locality<input name="locality" required minLength={2} maxLength={100} /></label><label>State<input name="state" defaultValue="Bihar" required maxLength={80} /></label><label>PIN code<input name="pinCode" inputMode="numeric" pattern="[0-9]{6}" required maxLength={6} /></label><label>Shipping charge (₹)<input type="number" min="0" max="100000" step="1" value={shipping} onChange={(e) => setShipping(e.target.value)} /></label></div>
      <div className="order-products-head"><div><h3>Items</h3><p>Prices come from the catalog; stock is reserved on save. Confirm tax/invoice treatment and final amount with the customer.</p></div><button type="button" className="button button-light" onClick={() => setLines((current) => [...current, { productId: '', quantity: '1' }])}>+ Add item</button></div>
      <div className="order-line-list">{lines.map((line, index) => { const product = products.find((item) => item.id === line.productId); return <div className="order-line" key={index}><label>Published product<select required value={line.productId} onChange={(e) => setLine(index, { productId: e.target.value })}><option value="">Select product</option>{products.map((item) => <option value={item.id} key={item.id}>{item.name} · {item.sku} · {rupees(item.price)} · stock {item.stock}</option>)}</select></label><label>Qty<input type="number" min="1" max={product?.stock || 100} required value={line.quantity} onChange={(e) => setLine(index, { quantity: e.target.value })} /></label><strong>{product ? rupees(product.price * (Number(line.quantity) || 0)) : '—'}</strong>{lines.length > 1 && <button type="button" className="danger-button" onClick={() => setLines((current) => current.filter((_, i) => i !== index))}>Remove</button>}</div>; })}</div>
      <div className="order-total-strip"><span>Items {rupees(subtotal)} + shipping {rupees(Number(shipping) || 0)}</span><b>Total {rupees(subtotal + (Number(shipping) || 0))}</b></div>
      <label className="order-note-label">Internal note<textarea name="adminNote" rows={2} maxLength={1000} placeholder="Optional private fulfilment note" /></label>
      <label className="order-confirm-check"><input type="checkbox" checked={confirmedSale} onChange={(e) => setConfirmedSale(e.target.checked)} required />I confirm this is a real customer-confirmed sale, not a website enquiry.</label>
      <div className="product-form-actions"><button className="button button-orange" disabled={busy || products.length === 0}>{busy ? 'Recording…' : 'Record manual order'}</button><span>No payment is collected here. Verify payment separately before marking it paid.</span></div>
    </form>

    <div className="admin-table-wrap order-list-wrap"><div className="admin-table-head"><div><span className="admin-kpi-label">ORDER TRACKING</span><h2>Orders ({orders.length})</h2></div><div className="order-filter"><label htmlFor="order-filter">Status</label><select id="order-filter" value={filter} onChange={(e) => setFilter(e.target.value)}><option value="ALL">All orders</option>{orderStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select><button className="button button-light" onClick={() => void load()} type="button">Refresh</button></div></div>
      {shown.length === 0 ? <div className="admin-empty">No orders in this view. This list contains only manually recorded, customer-confirmed sales.</div> : <div className="order-list">{shown.map((order) => <article className="order-card" key={order.id}><div className="order-card-top"><div><span className="order-code">{order.orderCode}</span><h3>{order.customer.name || 'Customer'} <a href={`tel:${order.customer.phone}`}>{order.customer.phone}</a></h3><small>{new Date(order.createdAt).toLocaleString('en-IN')} · {order.address.locality}, {order.address.pinCode}</small></div><b className="order-total">{rupees(order.total)}</b></div><div className="order-items-summary">{order.items.map((item) => <div key={item.id}><span>{item.product.name} <small>({item.product.sku})</small></span><span>{item.quantity} × {rupees(item.unitPrice)}</span></div>)}</div><div className="order-card-bottom"><div className="order-address">{order.address.line1}, {order.address.locality}, {order.address.city}, {order.address.state} {order.address.pinCode}</div><form data-order-form={order.id} className="order-update-form"><label>Status<select name="status" defaultValue={order.status}>{orderStatuses.map((status) => <option value={status} key={status}>{status}</option>)}</select></label><label>Payment<select name="paymentStatus" defaultValue={order.paymentStatus}>{paymentStatuses.map((status) => <option value={status} key={status}>{status}</option>)}</select></label><label>Private note<textarea rows={1} maxLength={1000} value={noteById[order.id] ?? order.adminNote} onChange={(e) => setNoteById((current) => ({ ...current, [order.id]: e.target.value }))} /></label><button type="button" className="button button-orange" disabled={saving === order.id} onClick={() => void saveOrder(order)}>{saving === order.id ? 'Saving…' : 'Save'}</button></form></div><div className="order-payment-note">Payment status is an owner-entered record; update only after checking actual payment proof.</div></article>)}</div>}
    </div>
  </>;
}
