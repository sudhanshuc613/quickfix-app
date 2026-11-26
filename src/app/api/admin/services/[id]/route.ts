import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
export const runtime = 'nodejs';
const schema = z.object({ name: z.string().trim().min(2).max(100), description: z.string().trim().max(700), basePrice: z.number().int().min(0).max(10_000_000), active: z.boolean() });
type Props = { params: Promise<{ id: string }> };
export async function PATCH(request: NextRequest, { params }: Props) {
  const admin = await getAdminSession(); if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params; const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Check the service name, description and whole-rupee price.' }, { status: 400 });
  try {
    const service = await prisma.$transaction(async (tx) => {
      const saved = await tx.service.update({ where: { id }, data: parsed.data });
      await tx.auditLog.create({ data: { action: 'SERVICE_UPDATED', entity: 'Service', entityId: id, details: { actor: admin, basePrice: parsed.data.basePrice, active: parsed.data.active } } });
      return saved;
    });
    return NextResponse.json({ service });
  } catch { return NextResponse.json({ error: 'Could not save service. Check that the database schema is up to date.' }, { status: 404 }); }
}
