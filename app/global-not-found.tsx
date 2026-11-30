import type { Metadata } from 'next';
import NotFoundContent from '@/app/components/NotFoundContent';

export const metadata: Metadata = {
  title: 'Page Not Found — Itinerary of Türkiye',
  description: 'This page could not be found. Browse the Türkiye guides or return to the home page.',
  robots: { index: false, follow: true },
};

/** Multiple document roots need a layout-independent response for unmatched URLs. */
export default function GlobalNotFound() {
  return <html lang="en"><body style={{ margin: 0 }}><NotFoundContent /></body></html>;
}
