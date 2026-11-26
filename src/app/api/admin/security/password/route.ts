import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { authenticator } from 'otplib';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { getAdminCredentials } from '@/lib/admin-credentials';
import { prisma } from '@/lib/prisma';
export const runtime = 'nodejs';
const password = z.string().min(14).max(200).regex(/[a-z]/, 'Use a lowercase letter.').regex(/[A-Z]/, 'Use an uppercase letter.').regex(/[0-9]/, 'Use a number.').regex(/[^A-Za-z0-9]/, 'Use a symbol.');
const schema = z.object({ currentPassword: z.string().min(1).max(200), totp: z.string().regex(/^\d{6}$/), newPassword: password });
export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin'); const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  let originHost = ''; try { originHost = new URL(origin || '').host; } catch { /* blocked below */ }
  if (!originHost || !host || host !== originHost) return NextResponse.json({ error: 'Request origin could not be verified.' }, { status: 403 });
  const admin = await getAdminSession(); if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'New password must be at least 14 characters and include upper/lowercase letters, a number and a symbol.' }, { status: 400 });
  const credentials = await getAdminCredentials(); if (!credentials) return NextResponse.json({ error: 'Admin credentials are not configured.' }, { status: 503 });
  const passwordOk = await bcrypt.compare(parsed.data.currentPassword, credentials.passwordHash).catch(() => false);
  const totpOk = authenticator.check(parsed.data.totp, credentials.totpSecret);
  if (!passwordOk || !totpOk) return NextResponse.json({ error: 'Current password or authenticator code is incorrect.' }, { status: 401 });
  if (parsed.data.currentPassword === parsed.data.newPassword) return NextResponse.json({ error: 'Choose a new password different from the current one.' }, { status: 400 });
  try {
    const passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await prisma.$transaction(async (tx) => {
      await tx.setting.upsert({ where: { key: 'adminCredentialOverride' }, update: { value: { passwordHash, updatedBy: admin, updatedAt: new Date().toISOString() } }, create: { key: 'adminCredentialOverride', value: { passwordHash, updatedBy: admin, updatedAt: new Date().toISOString() } } });
      await tx.auditLog.create({ data: { action: 'ADMIN_PASSWORD_CHANGED', entity: 'AdminCredentials', details: { actor: admin } } });
    });
    return NextResponse.json({ ok: true, message: 'Password changed. Keep the new password in a password manager. Your current session remains active until it expires.' });
  } catch { return NextResponse.json({ error: 'Could not save password. Confirm the database is connected and available.' }, { status: 503 }); }
}
