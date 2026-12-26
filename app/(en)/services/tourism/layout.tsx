import type { Metadata } from 'next';
import JsonLd from '@/app/(en)/components/JsonLd';
import { serviceSchema } from '@/lib/seo/schema';

const url = 'https://itineraryofturkiye.com/services/tourism';

export const metadata: Metadata = {
  title: 'Private Türkiye Travel Planning — Itinerary of Türkiye',
  description: 'Tailor-made Türkiye itineraries, private guides, transfers and practical local travel coordination for international visitors.',
  alternates: { canonical: url },
};

export default function TourismLayout({ children }: { children: React.ReactNode }) {
  const service = serviceSchema({
    path: '/services/tourism',
    name: 'Private Türkiye travel planning',
    serviceType: 'Tailor-made itinerary and travel coordination',
    audience: 'International visitors planning private travel in Türkiye',
  });

  return (
    <>
      <JsonLd data={service} />
      {children}
    </>
  );
}
