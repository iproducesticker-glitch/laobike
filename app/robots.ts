import type { MetadataRoute } from 'next';

const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://laobike.vercel.app';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/me', '/sell', '/saved', '/api/', '/auth/'] }],
    sitemap: `${site}/sitemap.xml`,
  };
}
