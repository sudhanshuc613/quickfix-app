import { randomUUID } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-session';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
const createSchema = z.object({
  customerName: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(10).max(24),
  addressLine1: z.string().trim().min(4).max(240),
  locality: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(80).default('Bihar'),
  pinCode: z.string().trim().regex(/^\d{6}$/, 'Enter a valid 6-digit PIN code.'),
  shipping: z.coerce.number().int().min(0).max(100000).default(0),
  adminNote: z.string().trim().max(1000).optional().default(''),
  confirmedSale: z.literal(true),
  items: z.array(z.object({ productId: z.string().min(1), quantity: z.coerce.number().int().min(1).max(100) })).min(1).max(30)
}).superRefine((value, ctx) => {
  const ids = value.items.map((item) => item.productId);
  if (new Set(ids).size !== ids.length) ctx.addIssue({ code: 'custom', path: ['items'], message: 'Add each product once and adjust its quantity.' });
  const digits = value.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) ctx.addIssue({ code: 'custom', path: ['phone'], message: 'Enter a valid phone number.' });
});

export async function GET() {
  if (!(await getAdminSession())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    const [orders, products] = await Promise.all([
      prisma.order.findMany({ include: { customer: true, address: true, items: { include: { product: { select: { name: true, sku: true, imageUrl: true } } } } }, orderBy: { createdAt: 'desc' }, take: 300 }),
      prisma.product.findMany({ where: { status: 'PUBLISHED', stock: { gt: 0 } }, select: { id: true, name: true, sku: true, price: true, stock: true }, orderBy: { name: 'asc' }, take: 500 })
    ]);
    return NextResponse.json({ orders, products });
  } catch {
    return NextResponse.json({ error: 'Orders are not ready. Apply the current database schema and confirm the database connection.' }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const admin = await getAdminSession();
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const parsed = createSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || 'Check the order details.' }, { status: 400 });
  const data = parsed.data;
  const phone = data.phone.replace(/\D/g, '').replace(/^0+/, '');
  const orderCode = `QF-${Date.now().toString(36).toUpperCase()}-${randomUUID().slice(0, 5).toUpperCase()}`;
  try {
    const order = await prisma.$transaction(async (tx) => {
      const ids = data.items.map((item) => item.productId);
      const products = await tx.product.findMany({ where: { id: { in: ids }, status: 'PUBLISHED' }, select: { id: true, name: true, sku: true, price: true, stock: true } });
      if (products.length !== ids.length) throw new Error('One or more products are no longer published. Refresh and try again.');
      const byId = new Map(products.map((product) => [product.id, product]));
      const subtotal = data.items.reduce((sum, item) => sum + (byId.get(item.productId)?.price ?? 0) * item.quantity, 0);
      const customer = await tx.customer.upsert({ where: { phone }, update: { name: data.customerName }, create: { phone, name: data.customerName } });
      const address = await tx.address.create({ data: { customerId: customer.id, label: 'Order address', line1: data.addressLine1, locality: data.locality, city: 'Patna', state: data.state, pinCode: data.pinCode } });
      const orderItems = data.items.map((item) => {
        const product = byId.get(item.productId)!;
        if (product.stock < item.quantity) throw new Error(`${product.name} has only ${product.stock} units available.`);
        return { productId: product.id, quantity: item.quantity, unitPrice: product.price };
      });
      for (const item of orderItems) {
        const reserved = await tx.product.updateMany({ where: { id: item.productId, status: 'PUBLISHED', stock: { gte: item.quantity } }, data: { stock: { decrement: item.quantity } } });
        if (reserved.count !== 1) throw new Error('Stock changed while saving. Refresh the catalog and try again.');
        await tx.inventoryEntry.create({ data: { productId: item.productId, delta: -item.quantity, reason: `Reserved for manual order ${orderCode}` } });
      }
      const created = await tx.order.create({ data: {
        orderCode, customerId: customer.id, addressId: address.id, subtotal, shipping: data.shipping,
        total: subtotal + data.shipping, paymentStatus: 'PENDING', adminNote: data.adminNote,
        items: { create: orderItems }
      }, include: { customer: true, address: true, items: { include: { product: { select: { name: true, sku: true, imageUrl: true } } } } } });
      await tx.auditLog.create({ data: { action: 'MANUAL_ORDER_CREATED', entity: 'Order', entityId: created.id, details: { actor: admin, orderCode, itemCount: orderItems.length, total: created.total } } });
      return created;
    });
    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not record the manual order.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
