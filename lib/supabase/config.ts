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
export const SUPABASE_ANON_KEY =
  clean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) || clean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

/** Which setting is wrong, without revealing any value. Empty string when all is fine. */
export function configProblem(): string {
  if (!SUPABASE_URL) return 'NEXT_PUBLIC_SUPABASE_URL: missing';
  if (!/^https?:\/\/[^/\s]+$/.test(SUPABASE_URL) || SUPABASE_URL.includes('YOUR-PROJECT'))
    return 'NEXT_PUBLIC_SUPABASE_URL: must look like https://xxxx.supabase.co';
  if (!SUPABASE_ANON_KEY) return 'NEXT_PUBLIC_SUPABASE_ANON_KEY: missing';
  if (SUPABASE_ANON_KEY.length <= 20) return 'NEXT_PUBLIC_SUPABASE_ANON_KEY: too short';
  return '';
}

/** False until the Supabase keys are set. The site then shows sample data and disables sign-in and posting. */
export function isSupabaseConfigured(): boolean {
  return configProblem() === '';
}
