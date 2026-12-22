import type { MetadataRoute } from 'next';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { supabaseServer } from '@/lib/supabase/server';
import { SITE_URL } from '@/lib/site';

const site = SITE_URL;
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    { url: site, changeFrequency: 'hourly', priority: 1 },
    { url: `${site}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
  ];
  if (!isSupabaseConfigured()) return pages;
  try {
    const db = await supabaseServer();
    const { data } = await db.from('listings').select('id, created_at').eq('is_live', true)
      .order('created_at', { ascending: false }).limit(5000);
    for (const r of data ?? []) pages.push({ url: `${site}/bike/${r.id}`, lastModified: r.created_at, changeFrequency: 'weekly', priority: 0.7 });
  } catch { /* the home page alone is still a valid sitemap */ }
  return pages;
}
