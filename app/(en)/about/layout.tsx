import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'About Us — Itinerary of Türkiye',
  description: 'Learn about Itinerary of Türkiye, our independent private trip planning and practical guides for visitors.',
  alternates: getStaticPageAlternates('/about'),
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
