import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'О нас — Itinerary of Türkiye',
  description:
    'Itinerary of Türkiye публикует путеводители и предлагает индивидуальное планирование частных поездок по Турции.',
  alternates: getStaticPageAlternates('/ru/about'),
  openGraph: {
    title: 'О нас — Itinerary of Türkiye',
    description: 'Путеводители и планирование частных путешествий по Турции.',
    url: 'https://itineraryofturkiye.com/ru/about',
    siteName: 'Itinerary of Türkiye',
    locale: 'ru_RU',
    type: 'website', images: [DEFAULT_SHARE_IMAGE],
  },
};

export default function RuAboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
