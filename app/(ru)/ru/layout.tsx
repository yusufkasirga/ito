import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Itinerary of Türkiye — путеводители и планирование частных поездок',
  description: 'Практические путеводители по Турции и индивидуальное планирование частных поездок.',
  alternates: { canonical: 'https://itineraryofturkiye.com/ru', languages: { en: 'https://itineraryofturkiye.com/', de: 'https://itineraryofturkiye.com/de', ru: 'https://itineraryofturkiye.com/ru', 'x-default': 'https://itineraryofturkiye.com/' } },
};

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <div lang="ru">{children}</div>;
}
