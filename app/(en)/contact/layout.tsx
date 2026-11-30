import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Itinerary of Türkiye',
  description: 'Contact Itinerary of Türkiye about private trip planning or a general question.',
  alternates: { canonical: 'https://itineraryofturkiye.com/contact' },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
