import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseServer } from '@/lib/supabase/server';
import { DEMO_LISTINGS } from '@/lib/demo';
import { prettyPhone, whatsappLink } from '@/lib/phone';

/**
 * Shows the seller's WhatsApp number and counts the reveal.
 * A browser that already revealed this number is not counted again for 30 days.
 */
export async function POST(request: NextRequest, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const cookieName = `rv_${id.replace(/[^a-zA-Z0-9-]/g, '').slice(0, 40)}`;
  const alreadyCounted = request.cookies.has(cookieName);

  let phone: string | null = null;
  if (!isSupabaseConfigured()) {
    const l = DEMO_LISTINGS.find((x) => x.id === id);
    phone = l ? '20555500' + l.phone_last2 : null;
  } else {
    if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: 'not_found' }, { status: 404 });
    const supabase = await supabaseServer();
    const { data, error } = await supabase.rpc('reveal_phone', { p_listing: id, p_count: !alreadyCounted });
    if (error) {
      console.error('reveal_phone', error);
      return NextResponse.json({ error: 'server' }, { status: 500 });
    }
    phone = (data as string | null) ?? null;
  }
  if (!phone) return NextResponse.json({ error: 'not_found' }, { status: 404 });

  const res = NextResponse.json({ phone: prettyPhone(phone), wa: whatsappLink(phone), counted: !alreadyCounted });
  res.cookies.set(cookieName, '1', { path: '/', maxAge: 60 * 60 * 24 * 30, httpOnly: true, sameSite: 'lax' });
  res.headers.set('Cache-Control', 'no-store');
  return res;
}
