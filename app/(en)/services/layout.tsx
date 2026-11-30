import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Our Services — Itinerary of Türkiye',
  description: 'Private trip planning in Türkiye, with practical destination guides and a separate information section for health travel.',
  alternates: getStaticPageAlternates('/services'),
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
