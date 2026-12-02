import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
export const runtime = 'nodejs';
export async function GET() {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const customers = await prisma.customer.findMany({
      include: { _count: { select: { orders: true } }, addresses: { orderBy: { createdAt: 'desc' }, take: 1 }, orders: { select: { orderCode: true, total: true, status: true, createdAt: true }, orderBy: { createdAt: 'desc' }, take: 1 } },
      orderBy: { updatedAt: 'desc' }, take: 1000
    });
    return NextResponse.json({ customers });
  } catch {
    return NextResponse.json({ error: 'Customer records require the connected database and current schema.' }, { status: 503 });
  }
}
