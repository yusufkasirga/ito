import { notFound } from 'next/navigation';
import { getDestination } from '@/app/(en)/destinations/destinationData';
import CityStory from '../../CityStory';

export function generateStaticParams() {
  return [{ slug: 'kayseri' }];
}

export default async function CityStoryPreview({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const city = getDestination(slug);
  if (!city) notFound();
  return <CityStory city={city} />;
}
