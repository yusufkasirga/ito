import type { Metadata } from 'next';
import HomeView from './components/HomeView';
import { SITE_URL } from '@/lib/config';
import { homeAlternates } from '@/lib/site-seo';

const title = 'Itinerary of Türkiye | Clinics, Stays and Journeys, Chosen with Evidence';
const description = 'An Istanbul advisory team paid only by you. Compare clinics, hotels and tables on the same entry questions, send us an offer to read, and plan the visit around your dates.';
const shareImage = '/videos/loops/galata.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: homeAlternates,
  openGraph: { title, description, url: SITE_URL + '/', type: 'website', locale: 'en_US', images: [shareImage] },
};

export default function Home() {
  return <HomeView />;
}
