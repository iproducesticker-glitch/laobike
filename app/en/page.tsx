import type { Metadata } from 'next';
import Home from '../page';
import { homeMetadata } from '@/lib/home-meta';

export const dynamic = 'force-dynamic';

/** The home page in English at its own address, so Google can find it. proxy.ts switches the language to English here. */
export function generateMetadata(): Metadata {
  return homeMetadata('en');
}

export default Home;
