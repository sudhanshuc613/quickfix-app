import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
const schema = z.object({
  status: z.enum(['PLACED', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'RETURNED']),
  paymentStatus: z.enum(['PENDING', 'PAID', 'FAILED', 'REFUNDED']),
  adminNote: z.string().trim().max(1000)
});
type Context = { params: Promise<{ id: string }> };

export async function PATCH(request: NextRequest, { params }: Context) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const { id } = await params;
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Choose a valid status and note.' }, { status: 400 });
  try {
    const updated = await prisma.$transaction(async (tx) => {
      const current = await tx.order.findUnique({ where: { id }, include: { items: true } });
      if (!current) throw new Error('Order not found.');
      const wasCancelled = current.status === 'CANCELLED';
      const willCancel = parsed.data.status === 'CANCELLED';
      if (willCancel && !wasCancelled) {
        for (const item of current.items) {
          await tx.product.update({ where: { id: item.productId }, data: { stock: { increment: item.quantity } } });
          await tx.inventoryEntry.create({ data: { productId: item.productId, delta: item.quantity, reason: `Restocked from cancelled order ${current.orderCode}` } });
        }
      } else if (!willCancel && wasCancelled) {
        for (const item of current.items) {
          const reserved = await tx.product.updateMany({ where: { id: item.productId, status: 'PUBLISHED', stock: { gte: item.quantity } }, data: { stock: { decrement: item.quantity } } });
          if (reserved.count !== 1) throw new Error('Cannot reopen order: one or more products do not have enough stock.');
          await tx.inventoryEntry.create({ data: { productId: item.productId, delta: -item.quantity, reason: `Re-reserved for reopened order ${current.orderCode}` } });
        }
      }
      const order = await tx.order.update({ where: { id }, data: parsed.data, include: { customer: true, address: true, items: { include: { product: { select: { name: true, sku: true, imageUrl: true } } } } } });
      await tx.auditLog.create({ data: { action: 'MANUAL_ORDER_UPDATED', entity: 'Order', entityId: id, details: { actor: admin, orderCode: order.orderCode, status: order.status, paymentStatus: order.paymentStatus } } });
      return order;
    });
    return NextResponse.json({ order: updated });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not update this order.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
