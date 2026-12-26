import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Über uns — Itinerary of Türkiye',
  description: 'Lernen Sie Itinerary of Türkiye kennen. Wir veröffentlichen Reiseratgeber und bieten individuelle Planung für private Reisen an.',
  alternates: getStaticPageAlternates('/de/about'),
};

export default function L({ children }: { children: React.ReactNode }) { return children; }
