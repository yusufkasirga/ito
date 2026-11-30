import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';
import DocumentLayout, { documentMetadata, documentViewport } from '@/app/components/DocumentLayout';

export const viewport = documentViewport;

export const metadata: Metadata = {
  ...documentMetadata,
  title: 'Itinerary of Türkiye — путеводители и планирование частных поездок',
  description: 'Практические путеводители по Турции и индивидуальное планирование частных поездок.',
  alternates: getStaticPageAlternates('/ru'),
};

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return <DocumentLayout lang="ru">{children}</DocumentLayout>;
}
