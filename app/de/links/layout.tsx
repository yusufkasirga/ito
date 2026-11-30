import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Links — Itinerary of Türkiye',
  alternates: getStaticPageAlternates('/de/links'),
  robots: { index: false, follow: true },
};
export default function L({ children }: { children: React.ReactNode }) { return children; }
