import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import JsonLd from '@/app/(en)/components/JsonLd';
import { webPageSchema } from '@/lib/seo/schema';

const url = `${SITE_URL}/services/medical-tourism`;
const title = 'Health Travel Guides for Türkiye — Itinerary of Türkiye';
const description = 'Independent health travel information for Türkiye. Find official provider directories and practical guides to written quotes and follow-up.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', images: [DEFAULT_SHARE_IMAGE] },
};

export default function MedicalTourismLayout({ children }: { children: React.ReactNode }) {
  const page = webPageSchema({ path: '/services/medical-tourism', name: title, description });

  return (
    <>
      <JsonLd data={page} />
      {children}
    </>
  );
}
