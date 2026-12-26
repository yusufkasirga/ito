import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/app/(en)/components/SiteHeader';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { destFocus } from '@/lib/imageFocus';
import styles from '@/app/(en)/TravelTools.module.css';

export const metadata: Metadata = {
  title: 'Compare Türkiye Destinations | Itinerary of Türkiye',
  description: 'Compare Istanbul, Cappadocia, Antalya and Bodrum to find the right starting point for your Türkiye trip.',
  alternates: { canonical: '/destinations/compare' },
};

const places = [
  {
    slug: 'istanbul', name: 'Istanbul', region: 'Marmara',
    suits: 'Museums, markets, food and days spent exploring different neighbourhoods.',
    base: 'Pick a neighbourhood close to the places you want to spend the most time.',
    tradeoff: 'Cross-city journeys can take time. Group your plans by neighbourhood.',
  },
  {
    slug: 'cappadocia', name: 'Cappadocia', region: 'Central Anatolia',
    suits: 'Valley walks, rock-cut churches, cave stays and early mornings outdoors.',
    base: 'Compare Göreme, Uçhisar and other villages based on the walks and sights you want.',
    tradeoff: 'Balloon flights depend on the weather. Keep a ground-based alternative in the plan.',
  },
  {
    slug: 'antalya', name: 'Antalya', region: 'Mediterranean',
    suits: 'Old-town walks, coastal days and trips to ancient sites.',
    base: 'Choose between an old-town base, a beach neighbourhood or a resort farther out.',
    tradeoff: 'A resort and an old-town hotel offer different access to restaurants and independent day trips.',
  },
  {
    slug: 'bodrum', name: 'Bodrum', region: 'Aegean',
    suits: 'Harbour evenings, coastal villages and time on the water.',
    base: 'Choose between Bodrum town and one of the bays around the peninsula.',
    tradeoff: 'Staying in a quieter bay can mean arranging transport for dinners and other outings.',
  },
];

const criteria = [
  { label: 'Best for', key: 'suits' },
  { label: 'Where to base yourself', key: 'base' },
  { label: 'What to plan around', key: 'tradeoff' },
] as const;

function pickPlace(value: string | string[] | undefined, fallback: number) {
  return places.find((place) => place.slug === value) ?? places[fallback];
}

export default async function CompareDestinations({ searchParams }: {
  searchParams: Promise<{ from?: string | string[]; to?: string | string[] }>;
}) {
  const { from, to } = await searchParams;
  const first = pickPlace(from, 0);
  const second = pickPlace(to, 1);
  const selected = [first, second];

  return (
    <div className={styles.page}>
      <SiteHeader />
      <main className={styles.content}>
        <Link className={styles.back} href="/all-turkiye-destinations">All destinations</Link>
        <h1>Which place fits your trip?</h1>
        <p className={styles.lede}>Choose two places to compare the experience, where you might stay and what to plan around.</p>
        <form className={styles.compareForm} method="get" action="/destinations/compare">
          <label htmlFor="compare-first">First destination
            <select id="compare-first" name="from" defaultValue={first.slug}>
              {places.map((place) => <option value={place.slug} key={place.slug}>{place.name}</option>)}
            </select>
          </label>
          <label htmlFor="compare-second">Second destination
            <select id="compare-second" name="to" defaultValue={second.slug}>
              {places.map((place) => <option value={place.slug} key={place.slug}>{place.name}</option>)}
            </select>
          </label>
          <button className={styles.action} type="submit">Compare places</button>
        </form>
        {first.slug === second.slug ? (
          <p className={styles.notice} role="status">Choose a different second destination to see how the two places compare.</p>
        ) : (
          <table className={styles.comparison}>
            <caption>Comparing {first.name} and {second.name}</caption>
            <colgroup><col className={styles.criteriaColumn} /><col /><col /></colgroup>
            <thead>
              <tr>
                <th scope="col">What matters to you</th>
                {selected.map((place) => (
                  <th scope="col" key={place.slug}>
                    <EditorialPhoto className={styles.destinationPhoto} src={`/images/dest/${place.slug}.jpg`} alt="" position={destFocus(place.slug)} sizes="(max-width: 650px) 36vw, (max-width: 1100px) 32vw, 300px" />
                    <Link href={`/destinations/${place.slug}`}>{place.name}</Link>
                    <span className={styles.region}>{place.region}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {criteria.map((criterion) => (
                <tr key={criterion.key}>
                  <th scope="row">{criterion.label}</th>
                  {selected.map((place) => <td key={place.slug}>{place[criterion.key]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className={styles.context}>Use these editorial notes to shortlist a base. The destination guides go deeper into neighbourhoods and practical planning.</p>
      </main>
    </div>
  );
}
