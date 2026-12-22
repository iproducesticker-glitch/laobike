import { createHash } from 'node:crypto';
import { headers } from 'next/headers';

/** A one-way hash, so rate limits never need to store an address or email as typed. */
export function limitHash(kind: string, value: string): string {
  return createHash('sha256').update(`${process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'laobike'}|${kind}|${value}`).digest('hex').slice(0, 32);
}

export async function clientIpHash(kind: string): Promise<string> {
  const h = await headers();
  const ip = (h.get('x-forwarded-for') ?? '').split(',')[0].trim() || h.get('x-real-ip') || 'unknown';
  return limitHash(kind, ip);
}
