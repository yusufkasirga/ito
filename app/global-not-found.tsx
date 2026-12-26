import type { Metadata } from 'next';
import RootDocument, { rootViewport } from '@/app/_root/RootDocument';
import NotFound from '@/app/(en)/not-found';

// Shown for an address that matches no page at all. The site has one root
// layout per language, so there is no single layout this page could inherit:
// it renders the whole document itself.
export const viewport = rootViewport;
export const metadata: Metadata = {
  title: 'Page Not Found — Itinerary of Türkiye',
  robots: { index: false },
};

export default function GlobalNotFound() {
  return <RootDocument locale="en"><NotFound /></RootDocument>;
}
