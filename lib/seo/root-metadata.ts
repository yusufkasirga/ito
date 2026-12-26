import type { Metadata } from 'next';
import { SITE_URL } from '../config';
import { isSearchPreview } from '../site-seo';
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from './identity';

// Site-wide defaults. Every root layout exports this; pages override the parts
// they need (title, description, canonical, language links).
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "TnMT4ipicMyjRooHW9Oub_W1Dp7BxLIz5tn_5Bqk_-A" },
  title: "Itinerary of Türkiye — Travel Guides & Private Trip Planning",
  description: "Independent private trip planning and practical guides to Türkiye, including travel information for visitors considering medical care.",
  openGraph: {
    title: "Itinerary of Türkiye",
    description: "Travel guides and independent planning for visits to Türkiye.",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Itinerary of Türkiye",
    description: "Travel guides and independent planning for visits to Türkiye.",
    images: [DEFAULT_SHARE_IMAGE.url],
  },
  robots: { index: !isSearchPreview(), follow: true },
};

