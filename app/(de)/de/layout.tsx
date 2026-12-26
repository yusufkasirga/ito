import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';

const title = 'Itinerary of Türkiye — Private Reiseplanung und Türkei-Ratgeber';
const description = 'Praktische Reiseratgeber und individuelle Planung für private Reisen in die Türkei.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://itineraryofturkiye.com/de',
    locale: 'de_DE',
    type: 'website', images: [DEFAULT_SHARE_IMAGE],
  },
  alternates: { canonical: 'https://itineraryofturkiye.com/de', languages: { en: 'https://itineraryofturkiye.com/', de: 'https://itineraryofturkiye.com/de', ru: 'https://itineraryofturkiye.com/ru', 'x-default': 'https://itineraryofturkiye.com/' } },
};

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return <div lang="de">{children}</div>;
}
