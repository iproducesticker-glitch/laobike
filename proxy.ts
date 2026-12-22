import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { LANG_COOKIE } from './lib/constants.ts';
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from './lib/supabase/config.ts';

/** Keeps the Supabase sign-in session fresh on every page request. */
export async function proxy(request: NextRequest) {
  // /en is the home page in English. The choice is kept, so the pages opened from it are in English too.
  const english = request.method === 'GET' && request.nextUrl.pathname === '/en';
  if (english) request.cookies.set('lang', 'en');
  const withLang = (r: NextResponse) => {
    if (english) r.cookies.set('lang', 'en', LANG_COOKIE);
    return r;
  };

  let response = NextResponse.next({ request });
  if (!isSupabaseConfigured()) return withLang(response);

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  // Refreshes an expired session. getClaims checks the token locally when it can, without a round trip.
  await supabase.auth.getClaims();
  return withLang(response);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)'],
};
