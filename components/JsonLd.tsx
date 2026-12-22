import { safeJson } from '@/lib/seo';

/** Facts about the page in the form search engines read. Not visible to visitors. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(data) }} />;
}
