import { NextResponse, type NextRequest } from 'next/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseServer } from '@/lib/supabase/server';
import { DEMO_LISTINGS } from '@/lib/demo';
import { PUBLIC_COLUMNS, type Listing } from '@/lib/listings';

/** Public data for a list of listing ids (used by the Saved page). Hidden listings are left out. */
export async function GET(request: NextRequest) {
  const ids = (request.nextUrl.searchParams.get('ids') ?? '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 100);
  if (ids.length === 0) return NextResponse.json({ items: [] });
  let items: Listing[] = [];
  if (!isSupabaseConfigured()) {
    items = DEMO_LISTINGS.filter((l) => ids.includes(l.id));
  } else {
    const valid = ids.filter((id) => /^[0-9a-f-]{36}$/i.test(id));
    if (valid.length) {
      const supabase = await supabaseServer();
      const { data } = await supabase.from('listings').select(PUBLIC_COLUMNS).in('id', valid).eq('is_live', true);
      items = (data ?? []) as unknown as Listing[];
    }
  }
  items.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
  return NextResponse.json({ items }, { headers: { 'Cache-Control': 'no-store' } });
}
