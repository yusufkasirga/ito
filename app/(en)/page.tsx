import type { Metadata } from 'next';
import HomeView from './components/HomeView';
import { SITE_URL } from '@/lib/config';
import { homeAlternates } from '@/lib/site-seo';

const title = 'Itinerary of Türkiye | Clinic Offers Checked, Private Trips Planned';
const description = 'A small Istanbul team that reads clinic offers and plans private trips. Send us your offer or your dates. The first reply is free, and only you pay us.';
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
