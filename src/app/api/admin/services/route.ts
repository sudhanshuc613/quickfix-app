import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';
export const runtime = 'nodejs';
export async function GET() {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try { const services = await prisma.service.findMany({ orderBy: { name: 'asc' } }); return NextResponse.json({ services }); }
  catch { return NextResponse.json({ error: 'Database is not ready. Connect it and apply the Prisma schema/seed first.' }, { status: 503 }); }
}
