import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { getStaticPageAlternates } from '@/lib/site-seo';
import LocalizedHome from '@/app/(en)/components/LocalizedHome';

const title = 'Турция: путеводители и планирование поездки | Itinerary of Türkiye';
const description = 'Откройте направления Турции, читайте путеводители и материалы о поездках на лечение или спланируйте частное путешествие с ITO.';

export const metadata: Metadata = {
  title,
  description,
  alternates: getStaticPageAlternates('/ru'),
  openGraph: { title, description, url: `${SITE_URL}/ru`, type: 'website', locale: 'ru_RU', images: [{ url: '/images/hero-poster-1920x1080.jpg', width: 1920, height: 1080 }] },
};

export default function Home() {
  return <LocalizedHome locale="ru" />;
}
