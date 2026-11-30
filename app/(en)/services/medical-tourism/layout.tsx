import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';

const url = `${SITE_URL}/services/medical-tourism`;
const title = 'Health Travel Guides for Türkiye — Itinerary of Türkiye';
const description = 'Independent health travel information for Türkiye. Find official provider directories and practical guides to written quotes and follow-up.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website' },
};

export default function MedicalTourismLayout({ children }: { children: React.ReactNode }) {
  const page = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    name: title,
    description,
    url,
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(page) }} />
      {children}
    </>
  );
}
