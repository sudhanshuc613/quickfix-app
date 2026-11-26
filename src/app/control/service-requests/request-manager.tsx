'use client';

import { useState } from 'react';
type Item = { id: string; name: string; phone: string; locality: string; service: string; model: string; details: string; preferredAt: string; sourcePath: string; status: string; adminNote: string; createdAt: string };
type Props = { initial: Item[]; counts: Record<string, number> };
const statuses = ['NEW', 'CONTACTED', 'SCHEDULED', 'CLOSED', 'SPAM'];
export function RequestManager({ initial, counts }: Props) {
  const [items, setItems] = useState(initial); const [notes, setNotes] = useState<Record<string,string>>({}); const [busy, setBusy] = useState(''); const [message, setMessage] = useState('');
  async function save(item: Item) {
    setBusy(item.id); setMessage('');
    try {
      const response = await fetch(`/api/admin/service-requests/${item.id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: item.status, adminNote: notes[item.id] ?? item.adminNote }) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Update failed.');
      setItems((old) => old.map((row) => row.id === item.id ? { ...row, ...result.request } : row)); setMessage('Request updated.');
    } catch (error) { setMessage(error instanceof Error ? error.message : 'Update failed.'); }
    finally { setBusy(''); }
  }
  return <><div className="request-counts">{['NEW','CONTACTED','SCHEDULED','CLOSED'].map((status) => <span key={status}><b>{counts[status] || 0}</b>{status.toLowerCase()}</span>)}</div>{message && <div role="status" className="admin-notice">{message}</div>}{items.length === 0 ? <div className="admin-empty">No enquiries yet. New website requests will appear here after the database schema is applied and the database is connected.</div> : <div className="request-list">{items.map((item) => <article className="request-card" key={item.id}><div className="request-card-head"><div><span className="status-pill">{item.status}</span><h2>{item.name} · <a href={`tel:${item.phone}`}>{item.phone}</a></h2><small>{new Date(item.createdAt).toLocaleString('en-IN')} · {item.locality} · {item.sourcePath}</small></div><a className="request-call" href={`tel:${item.phone}`}>Call customer</a></div><div className="request-facts"><p><b>Service</b>{item.service}</p><p><b>Purifier</b>{item.model || 'Not supplied'}</p><p><b>Preferred time</b>{item.preferredAt || 'Not supplied'}</p><p className="request-details"><b>Issue / details</b>{item.details || 'Not supplied'}</p></div><div className="request-admin-actions"><label>Status<select value={item.status} onChange={(event) => setItems((old) => old.map((row) => row.id === item.id ? { ...row, status: event.target.value } : row))}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label><label className="request-note">Internal note<textarea maxLength={1000} rows={2} value={notes[item.id] ?? item.adminNote} onChange={(event) => setNotes((old) => ({ ...old, [item.id]: event.target.value }))} placeholder="Follow-up note for staff" /></label><button className="button button-orange" type="button" disabled={busy === item.id} onClick={() => save(item)}>{busy === item.id ? 'Saving…' : 'Save update'}</button></div></article>)}</div>}</>;
}
