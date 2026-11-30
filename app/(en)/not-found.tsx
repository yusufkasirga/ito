import type { Metadata } from 'next';
import NotFoundContent from '@/app/components/NotFoundContent';

export const metadata: Metadata = {
  title: 'Page Not Found — Itinerary of Türkiye',
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundContent />;
}
