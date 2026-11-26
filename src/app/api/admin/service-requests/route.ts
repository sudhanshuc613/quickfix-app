import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export async function GET() {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const [requests, counts] = await Promise.all([
      prisma.serviceRequest.findMany({ orderBy: { createdAt: 'desc' }, take: 200 }),
      prisma.serviceRequest.groupBy({ by: ['status'], _count: { _all: true } })
    ]);
    return NextResponse.json({ requests, counts: Object.fromEntries(counts.map((item) => [item.status, item._count._all])) });
  } catch { return NextResponse.json({ error: 'Service request database is not ready. Apply the current Prisma schema first.' }, { status: 503 }); }
}
