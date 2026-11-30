import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';
export const metadata: Metadata = {
  title: 'Kundenstimmen — Itinerary of Türkiye',
  description: 'Was unsere Kunden aus UK, USA, Australien und darüber hinaus über die Zusammenarbeit mit Itinerary of Türkiye sagen (übersetzt).',
  alternates: getStaticPageAlternates('/de/testimonials'),
};
export default function L({ children }: { children: React.ReactNode }) { return children; }
