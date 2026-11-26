import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
function createPrismaClient() {
  // Safe development/preview fallback: this is a deliberately non-routable local URL,
  // not a database credential. Public pages can render without DB setup; write/read
  // workflows remain unavailable until a real DATABASE_URL is configured.
  const connectionString = process.env.DATABASE_URL || 'postgresql://quickfix:quickfix@127.0.0.1:5432/quickfix?connect_timeout=2';
  return new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
