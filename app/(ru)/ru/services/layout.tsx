import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Услуги — Itinerary of Türkiye',
  description:
    'Планирование частных поездок по Турции и практические материалы о подготовке к путешествиям и поездкам на лечение.',
  alternates: getStaticPageAlternates('/ru/services'),
  openGraph: {
    title: 'Услуги — Itinerary of Türkiye',
    description: 'Планирование частных поездок и путеводители по Турции.',
    url: 'https://itineraryofturkiye.com/ru/services',
    siteName: 'Itinerary of Türkiye',
    locale: 'ru_RU',
    type: 'website', images: [DEFAULT_SHARE_IMAGE],
  },
};

export default function RuServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
