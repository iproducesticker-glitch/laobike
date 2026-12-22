import type { Metadata } from 'next';
import type { Lang } from './i18n.ts';
import { pageMeta } from './seo.ts';

const TEXT: Record<Lang, { title: string; description: string; path: string }> = {
  lo: {
    title: 'ຊື້ ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ – LaoBike',
    description: 'ຕະຫຼາດຊື້-ຂາຍ ລົດຈັກມືສອງ ທົ່ວລາວ: Honda, Yamaha, Suzuki ແລະ ອື່ນໆ. ເບິ່ງຮູບ ແລະ ລາຄາ, ຕິດຕໍ່ຜູ້ຂາຍໂດຍກົງທາງ WhatsApp. ລົງປະກາດຂາຍລົດຟຣີ.',
    path: '/',
  },
  en: {
    title: 'Used motorbikes for sale in Laos – LaoBike',
    description: 'Buy and sell used motorbikes in Laos: Honda, Yamaha, Suzuki and more. See photos and prices, contact the seller directly on WhatsApp. Posting is free.',
    path: '/en',
  },
};

export function homeMetadata(lang: Lang): Metadata {
  const m = TEXT[lang];
  const meta = pageMeta(m);
  return { ...meta, title: { absolute: m.title }, alternates: { canonical: m.path, languages: { lo: '/', en: '/en', 'x-default': '/' } } };
}
