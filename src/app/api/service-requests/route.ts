import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
const bodySchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(10).max(16),
  locality: z.string().trim().min(2).max(100),
  service: z.string().trim().min(3).max(100),
  model: z.string().trim().max(150).optional().default(''),
  details: z.string().trim().max(700).optional().default(''),
  preferredAt: z.string().trim().max(120).optional().default(''),
  sourcePath: z.string().trim().max(200).startsWith('/').optional().default('/'),
  consent: z.literal(true),
  website: z.string().max(0).optional().default('')
});
const rateStore = globalThis as typeof globalThis & { qfRequestRate?: Map<string, number[]> };
const requests = rateStore.qfRequestRate ??= new Map<string, number[]>();

export async function POST(request: NextRequest) {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  let originHost = '';
  try { originHost = new URL(request.headers.get('origin') || '').host; } catch { /* blocked below */ }
  if (!host || host !== originHost) return NextResponse.json({ error: 'Form origin check failed. Refresh and try again.' }, { status: 403 });
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 16_000) return NextResponse.json({ error: 'Form is too large.' }, { status: 413 });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please check your name, phone, service, area and consent.' }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ ok: true, reference: 'received' }, { status: 202 });
  const normalizedPhone = parsed.data.phone.replace(/[\s()-]/g, '');
  if (!/^(?:\+91)?[6-9]\d{9}$/.test(normalizedPhone)) return NextResponse.json({ error: 'Enter a valid Indian mobile number.' }, { status: 400 });
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const recent = (requests.get(ip) || []).filter((time) => now - time < 15 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: 'Too many enquiries from this connection. Please try again later or call QuickFix.' }, { status: 429 });
  recent.push(now); requests.set(ip, recent);
  if (requests.size > 2000) for (const [key, times] of requests) { if (!times.some((time) => now - time < 15 * 60 * 1000)) requests.delete(key); }
  try {
    const row = await prisma.serviceRequest.create({ data: {
      name: parsed.data.name, phone: normalizedPhone, locality: parsed.data.locality,
      service: parsed.data.service, model: parsed.data.model, details: parsed.data.details,
      preferredAt: parsed.data.preferredAt, sourcePath: parsed.data.sourcePath, consentedAt: new Date()
    }, select: { id: true, createdAt: true } });
    return NextResponse.json({ ok: true, reference: `QF-${row.id.slice(-8).toUpperCase()}`, createdAt: row.createdAt.toISOString() }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Enquiry storage is not ready right now. You can still send the details to QuickFix on WhatsApp.' }, { status: 503 });
  }
}
