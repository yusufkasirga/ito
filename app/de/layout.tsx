import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';
import DocumentLayout, { documentMetadata, documentViewport } from '@/app/components/DocumentLayout';

export const viewport = documentViewport;

const title = 'Itinerary of Türkiye — Private Reiseplanung und Türkei-Ratgeber';
const description = 'Praktische Reiseratgeber und individuelle Planung für private Reisen in die Türkei.';

export const metadata: Metadata = {
  ...documentMetadata,
  title,
  description,
  openGraph: {
    ...documentMetadata.openGraph,
    title,
    description,
    url: 'https://itineraryofturkiye.com/de',
    locale: 'de_DE',
    type: 'website',
  },
  alternates: getStaticPageAlternates('/de'),
};

export default function DeLayout({ children }: { children: React.ReactNode }) {
  return <DocumentLayout lang="de">{children}</DocumentLayout>;
}
