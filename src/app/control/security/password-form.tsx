'use client';

import { FormEvent, useState } from 'react';
export function PasswordForm() {
  const [message, setMessage] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const formElement = event.currentTarget; setError(''); setMessage(''); setBusy(true); const data = new FormData(formElement);
    const currentPassword = String(data.get('currentPassword') || ''); const newPassword = String(data.get('newPassword') || ''); const confirmPassword = String(data.get('confirmPassword') || '');
    if (newPassword !== confirmPassword) { setError('New password and confirmation do not match.'); setBusy(false); return; }
    try { const response = await fetch('/api/admin/security/password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ currentPassword, newPassword, totp: data.get('totp') }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error || 'Could not change password.'); setMessage(result.message || 'Password changed.'); formElement.reset(); }
    catch (e) { setError(e instanceof Error ? e.message : 'Could not change password.'); }
    finally { setBusy(false); }
  }
  return <form className="product-form settings-form" onSubmit={submit}><div className="product-form-grid"><label>Current password<input name="currentPassword" type="password" autoComplete="current-password" required maxLength={200} /></label><label>Current 6-digit authenticator code<input name="totp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required /></label><label>New password<input name="newPassword" type="password" autoComplete="new-password" required minLength={14} maxLength={200} /></label><label>Confirm new password<input name="confirmPassword" type="password" autoComplete="new-password" required minLength={14} maxLength={200} /></label></div><div className="product-form-actions"><button className="button button-orange" disabled={busy}>{busy ? 'Changing…' : 'Change admin password'}</button>{message && <span role="status" className="security-success">{message}</span>}{error && <span role="alert" className="security-error">{error}</span>}</div><p className="admin-hint">Use at least 14 characters with uppercase and lowercase letters, a number and a symbol. Store it in a password manager. The new hash is saved in the connected database; keep the database backed up. The authenticator secret is still managed in the private deployment environment.</p></form>;
}
