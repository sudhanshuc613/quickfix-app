import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
const schema = z.object({ status: z.enum(['NEW', 'CONTACTED', 'SCHEDULED', 'CLOSED', 'SPAM']), adminNote: z.string().trim().max(1000).optional() });
type Props = { params: Promise<{ id: string }> };
export async function PATCH(request: NextRequest, { params }: Props) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Select a valid status and note.' }, { status: 400 });
  try {
    const record = await prisma.$transaction(async (tx) => {
      const updated = await tx.serviceRequest.update({ where: { id }, data: parsed.data });
      await tx.auditLog.create({ data: { action: 'SERVICE_REQUEST_UPDATED', entity: 'ServiceRequest', entityId: id, details: { actor: admin, status: parsed.data.status } } });
      return updated;
    });
    return NextResponse.json({ request: record });
  } catch { return NextResponse.json({ error: 'Could not update request; it may have been removed.' }, { status: 404 }); }
}
