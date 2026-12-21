/** Tidies a pasted value: trims spaces, surrounding quotes and a trailing slash. */
function clean(v: string | undefined): string {
  return (v ?? '').trim().replace(/^["']|["']$/g, '').trim();
}

// Each NEXT_PUBLIC_ name is written out in full so Next.js can build it into the browser code.
// Common copy-paste mistakes are tolerated: a REST path after the URL, or the newer "publishable" key name.
export const SUPABASE_URL = clean(process.env.NEXT_PUBLIC_SUPABASE_URL)
  .replace(/\/(rest|auth|storage)\/v1\/?.*$/, '')
  .replace(/\/+$/, '')
  .replace(/^(?!https?:\/\/)(?=[\w-]+\.supabase\.(co|in)$)/, 'https://');
const looksLikeKey = (v: string) => v.length > 20 && /^[A-Za-z0-9._-]+$/.test(v);
const anonCandidates = [clean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY), clean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)];
// Prefer whichever of the two names holds a real key, so a stale value under one name can't hide a good one.
export const SUPABASE_ANON_KEY = anonCandidates.find(looksLikeKey) ?? anonCandidates.find(Boolean) ?? '';

/** Which setting is wrong, without revealing any value. Empty string when all is fine. */
export function configProblem(): string {
  if (!SUPABASE_URL) return 'NEXT_PUBLIC_SUPABASE_URL: missing';
  if (!/^https?:\/\/[^/\s]+$/.test(SUPABASE_URL) || SUPABASE_URL.includes('YOUR-PROJECT'))
    return 'NEXT_PUBLIC_SUPABASE_URL: must look like https://xxxx.supabase.co';
  if (!SUPABASE_ANON_KEY) return 'NEXT_PUBLIC_SUPABASE_ANON_KEY: missing';
  if (SUPABASE_ANON_KEY.length <= 20) return 'NEXT_PUBLIC_SUPABASE_ANON_KEY: too short';
  if (!/^[A-Za-z0-9._-]+$/.test(SUPABASE_ANON_KEY))
    return 'NEXT_PUBLIC_SUPABASE_ANON_KEY: not a key (paste the long code that starts with eyJ or sb_publishable_)';
  if (typeof window === 'undefined') {
    const secret = serviceRoleKey();
    if (!secret) return 'SUPABASE_SERVICE_ROLE_KEY: missing';
    if (secret.length <= 20 || !/^[A-Za-z0-9._-]+$/.test(secret))
      return 'SUPABASE_SERVICE_ROLE_KEY: not a key (paste the long code that starts with eyJ or sb_secret_)';
    if (secret === SUPABASE_ANON_KEY) return 'SUPABASE_SERVICE_ROLE_KEY: same as the anon key, use the service_role / secret key';
  }
  return '';
}

/** False until the Supabase keys are set. The site then shows sample data and disables sign-in and posting. */
export function isSupabaseConfigured(): boolean {
  return configProblem() === '';
}

/** The server-only key, from SUPABASE_SERVICE_ROLE_KEY or SUPABASE_SECRET_KEY, whichever holds a real key. */
export function serviceRoleKey(): string {
  const c = [clean(process.env.SUPABASE_SERVICE_ROLE_KEY), clean(process.env.SUPABASE_SECRET_KEY)];
  return c.find(looksLikeKey) ?? c.find(Boolean) ?? '';
}
