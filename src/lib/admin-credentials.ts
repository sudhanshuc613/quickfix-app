import { prisma } from '@/lib/prisma';
export type AdminCredentials = { username: string; passwordHash: string; totpSecret: string };
export async function getAdminCredentials(): Promise<AdminCredentials | null> {
  const username = process.env.ADMIN_USERNAME;
  const bootstrapHash = process.env.ADMIN_PASSWORD_HASH;
  const totpSecret = process.env.ADMIN_TOTP_SECRET;
  if (!username || !bootstrapHash || !totpSecret || !process.env.SESSION_SECRET) return null;
  let passwordHash = bootstrapHash;
  try {
    const saved = await prisma.setting.findUnique({ where: { key: 'adminCredentialOverride' }, select: { value: true } });
    if (saved?.value && typeof saved.value === 'object' && !Array.isArray(saved.value)) {
      const candidate = (saved.value as Record<string, unknown>).passwordHash;
      if (typeof candidate === 'string' && candidate.startsWith('$2')) passwordHash = candidate;
    }
  } catch { /* Bootstrap hash remains the recovery fallback if the DB is unavailable. */ }
  return { username, passwordHash, totpSecret };
}
