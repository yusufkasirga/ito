import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Links — Itinerary of Türkiye',
  alternates: getStaticPageAlternates('/links'),
  robots: { index: false, follow: true }, // bio hedef sayfası; arama sonuçlarında gereksiz
};

export default function LinksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
