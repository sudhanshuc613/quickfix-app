import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { defaultSiteSeo, getSiteSeo } from '@/lib/site-seo';
import { prisma } from '@/lib/prisma';
export const runtime = 'nodejs';
const schema = z.object({
  siteTitle: z.string().trim().min(10).max(100),
  siteDescription: z.string().trim().min(40).max(300),
  homeTitle: z.string().trim().min(10).max(100),
  homeDescription: z.string().trim().min(40).max(300)
});
export async function GET() {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ seo: await getSiteSeo(), defaults: defaultSiteSeo });
}
export async function PUT(request: NextRequest) {
  const admin = await getAdminSession(); if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Use a useful title and description within the shown character limits.' }, { status: 400 });
  try {
    await prisma.$transaction(async (tx) => {
      await tx.setting.upsert({ where: { key: 'siteSeo' }, update: { value: parsed.data }, create: { key: 'siteSeo', value: parsed.data } });
      await tx.auditLog.create({ data: { action: 'SITE_SEO_UPDATED', entity: 'Setting', entityId: 'siteSeo', details: { actor: admin } } });
    });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: 'Could not save SEO settings. Check the database connection/schema.' }, { status: 503 }); }
}
