import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL } from '@/lib/config';
import CityStory from '@/app/(en)/preview/CityStory';
import { getDestination, destinationSlugs } from '../destinationData';
import { getLibraryArticle, getLibraryArticles } from '@/lib/library-content.mjs';
import LibraryArticle, { libraryMetadata } from '@/app/(en)/blog/LibraryArticle';
import { destinationPhoto } from '../photography';
import { guidesForPlace } from '@/app/(en)/blog/relatedGuides';

const planningGuides: Partial<Record<string, { label: string; href: string }[]>> = {
  istanbul: [
    { label: 'Build a three-day Istanbul route', href: '/blog/3-days-in-istanbul-itinerary' },
    { label: 'Compare the airports and transfers', href: '/blog/istanbul-airport-transfer' },
    { label: 'Choose where to stay', href: '/blog/where-to-stay-in-istanbul' },
    { label: 'Plan a hotel departure before sunrise', href: '/services/how-should-you-plan-an-early-morning-departure-from-an-istanbul-hotel' },
    { label: 'Find a backup for the last ferry', href: '/blog/how-do-you-avoid-missing-the-last-ferry-across-the-bosphorus' },
  ],
  cappadocia: [
    { label: 'Choose a base town', href: '/blog/cappadocia-where-to-stay-base-town' },
    { label: 'Plan three days in Cappadocia', href: '/blog/3-days-in-cappadocia' },
    { label: 'Compare airport transfers', href: '/blog/cappadocia-airport-transfer' },
  ],
  antalya: [
    { label: 'Plan your arrival at Antalya Airport', href: '/services/antalya-airport-ayt-guide' },
    { label: 'Explore a Turkish Riviera route', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide' },
    { label: 'Plan an archaeology museum visit', href: '/services/antalya-archaeology-museum' },
  ],
  ankara: [
    { label: 'Plan an Anıtkabir visit with limited mobility', href: '/destinations/how-can-you-visit-anitkabir-with-limited-mobility' },
  ],
  konya: [
    { label: 'Visit Çatalhöyük without hiring a car', href: '/destinations/can-you-visit-catalhoyuk-without-renting-a-car' },
    { label: 'Plan a day in Sille', href: '/destinations/how-do-you-plan-a-visit-to-sille-from-central-konya' },
  ],
  bolu: [
    { label: 'Time a Yedigöller and Abant trip', href: '/destinations/yedigoller-abant-guide' },
    { label: 'See Mudurnu and Göynük in two days', href: '/destinations/mudurnu-goynuk-guide' },
    { label: 'Compare Kartalkaya with other ski resorts', href: '/blog/turkiye-ski-resort-choice-winter-2026-27' },
  ],
  corum: [
    { label: 'Plan the Hattusa excursion', href: '/blog/hattusa-turkey-guide' },
    { label: 'Continue to Amasya', href: '/blog/amasya-turkey-guide' },
    { label: 'Spend a day or two in Ankara first', href: '/blog/ankara-travel-guide' },
  ],
  aksaray: [
    { label: 'Plan the Ihlara walk and Selime', href: '/services/ihlara-valley-selime-monastery' },
    { label: 'Time a stop at Lake Tuz', href: '/blog/tuz-golu-turkey' },
    { label: 'Add three days in Cappadocia', href: '/blog/3-days-in-cappadocia' },
  ],
  nigde: [
    { label: 'Add three days in Cappadocia', href: '/blog/3-days-in-cappadocia' },
    { label: 'Choose a Cappadocia base town', href: '/blog/cappadocia-where-to-stay-base-town' },
    { label: 'Walk the Cappadocia valleys', href: '/blog/cappadocia-hiking-trails' },
  ],
  isparta: [
    { label: 'Time the rose harvest around Lake Eğirdir', href: '/destinations/isparta-rose-harvest-egirdir' },
    { label: 'Compare Sagalassos with Termessos', href: '/blog/termessos-sagalassos-guide' },
    { label: 'Compare ski resorts for this winter', href: '/blog/turkiye-ski-resort-choice-winter-2026-27' },
  ],
  gaziantep: [
    { label: 'Plan meals around dietary requirements', href: '/blog/how-should-you-plan-a-gaziantep-food-trip-with-dietary-restrictions' },
  ],
};

export function generateStaticParams() {
  return [...destinationSlugs, ...getLibraryArticles('destinations').map((a) => a.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  const library = d ? undefined : getLibraryArticle('destinations', slug);
  if (library) return libraryMetadata(library);
  if (!d) return {};
  const photo = destinationPhoto(slug);
  return {
    title: `${d.name}, Türkiye — What to See & How We Plan It`,
    description: `${d.tagline} A private, honest guide to ${d.name} and the places worth your time — planned around you by Itinerary of Türkiye.`,
    alternates: { canonical: `${SITE_URL}/destinations/${d.slug}` },
    openGraph: { title: `${d.name}, Türkiye`, description: d.tagline, url: `${SITE_URL}/destinations/${d.slug}`, type: 'article', images: [photo && !photo.regional ? photo.src : DEFAULT_SHARE_IMAGE] },
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDestination(slug);
  const library = d ? undefined : getLibraryArticle('destinations', slug);
  if (library) return <LibraryArticle article={library} />;
  if (!d) notFound();

  const url = `${SITE_URL}/destinations/${d.slug}`;
  const photo = destinationPhoto(slug);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: `${d.name}, Türkiye`,
      description: d.tagline,
      url,
      ...(photo && !photo.regional ? { image: `${SITE_URL}${photo.src}` } : {}),
      containedInPlace: { '@type': 'Country', name: 'Türkiye' },
      includesAttraction: d.attractions.map((a) => ({ '@type': 'TouristAttraction', name: a.name, description: a.desc })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'All Türkiye Destinations', item: `${SITE_URL}/all-turkiye-destinations` },
        { '@type': 'ListItem', position: 3, name: d.name, item: url },
      ],
    },
  ];


  const comparable = ['istanbul', 'cappadocia', 'antalya', 'bodrum'].includes(d.slug);
  const comparisonTarget = d.slug === 'cappadocia' ? 'istanbul' : 'cappadocia';
  const curatedGuides = planningGuides[d.slug] ?? [];
  // Curated links first, then every guide that names this place, so city pages lead to their detail guides.
  const guides = [...curatedGuides, ...guidesForPlace(d.slug, d.name, curatedGuides.map((guide) => guide.href), 12 - curatedGuides.length)];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CityStory city={d} live guides={guides} compareHref={comparable ? `/destinations/compare?from=${d.slug}&to=${comparisonTarget}` : undefined} />
    </>
  );
}
