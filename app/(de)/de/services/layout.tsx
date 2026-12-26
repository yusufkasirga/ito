import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Unsere Leistungen — Itinerary of Türkiye',
  description: 'Individuelle Planung privater Türkei-Reisen sowie Ratgeber zur Vorbereitung und zu Gesundheitsreisen.',
  alternates: getStaticPageAlternates('/de/services'),
};

export default function L({ children }: { children: React.ReactNode }) { return children; }
