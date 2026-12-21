import { createHash } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseAdmin } from '@/lib/supabase/server';
import { DEMO_LISTINGS } from '@/lib/demo';
import { prettyPhone, whatsappLink } from '@/lib/phone';

/** An anonymous, salted fingerprint of the visitor (IP + browser). Never stored in clear. */
function viewerId(request: NextRequest): string {
  const ip = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  const ua = (request.headers.get('user-agent') ?? '').slice(0, 200);
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY ?? 'laobike';
  return createHash('sha256').update(`${salt}|${ip}|${ua}`).digest('hex').slice(0, 32);
}

/**
 * Shows the seller's WhatsApp number and counts the reveal: once per person per listing per day.
 * One person can open at most 60 different numbers an hour, which slows down number scraping.
 */
export async function POST(request: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const noStore = { 'Cache-Control': 'no-store' };

  let phone: string | null = null;
  if (!isSupabaseConfigured()) {
    const l = DEMO_LISTINGS.find((x) => x.id === id);
    phone = l ? '20555500' + l.phone_last2 : null;
  } else {
    if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'not_found' }, { status: 404, headers: noStore });
    const { data, error } = await supabaseAdmin().rpc('reveal_phone', { p_listing: id, p_viewer: viewerId(request) });
    if (error) {
      if (error.message.includes('rate_limited')) return NextResponse.json({ error: 'rate_limited' }, { status: 429, headers: noStore });
      console.error('reveal_phone', error);
      return NextResponse.json({ error: 'server' }, { status: 500, headers: noStore });
    }
    phone = (data as string | null) ?? null;
  }
  if (!phone) return NextResponse.json({ error: 'not_found' }, { status: 404, headers: noStore });
  return NextResponse.json({ phone: prettyPhone(phone), wa: whatsappLink(phone) }, { headers: noStore });
}
