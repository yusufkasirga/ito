import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { getStaticPageAlternates } from '@/lib/site-seo';
import LocalizedHome from '@/app/(en)/components/LocalizedHome';

const title = 'Türkei-Reiseführer & persönliche Planung | Itinerary of Türkiye';
const description = 'Reiseziele entdecken, praktische Ratgeber zu Reisen und Gesundheitsreisen lesen oder eine private Türkei-Reise mit ITO planen.';

export const metadata: Metadata = {
  title,
  description,
  alternates: getStaticPageAlternates('/de'),
  openGraph: { title, description, url: `${SITE_URL}/de`, type: 'website', locale: 'de_DE', images: [{ url: '/images/hero-poster-1920x1080.jpg', width: 1920, height: 1080 }] },
};

export default function Home() {
  return <LocalizedHome locale="de" />;
}
