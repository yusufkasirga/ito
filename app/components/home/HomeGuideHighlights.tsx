import Image from 'next/image';
import Link from 'next/link';
import HomeArrow from '@/app/components/home/HomeArrow';
import styles from './HomeGuideHighlights.module.css';

const featureSizes = '(max-width: 760px) calc(100vw - 36px), (max-width: 1080px) calc(54vw - 37px), (max-width: 1432px) calc(54vw - 59px), 716px';
const compactSizes = '(max-width: 760px) calc(33vw - 12px), (max-width: 1080px) calc(18vw - 13px), (max-width: 1432px) calc(18vw - 19px), 235px';

// The three local photo sources are recorded in docs/launch/image-credits.md.
const guides = [
  {
    id: 'cappadocia-stays',
    label: 'Cappadocia',
    title: 'Which village should you stay in?',
    description: 'Compare five base towns for walks, views and airport transfers.',
    href: '/blog/cappadocia-where-to-stay-base-town',
    image: '/images/home/uchisar-guide.webp',
    alt: 'Uçhisar Castle above the village in Cappadocia',
    sizes: featureSizes,
  },
  {
    id: 'car-free-family',
    label: 'Family travel',
    title: 'Istanbul with kids, without a car',
    description: 'Four days by tram and ferry, with an optional train extension.',
    href: '/blog/car-free-family-itinerary-turkey',
    image: '/images/hero-tram-1000x1250.jpg',
    alt: 'A red heritage tram on an Istanbul street',
    sizes: compactSizes,
  },
  {
    id: 'travel-seasons',
    label: 'When to go',
    title: 'Türkiye, month by month',
    description: 'Compare weather and crowds in Istanbul, Cappadocia and on the coast.',
    href: '/blog/best-time-to-visit-turkey',
    image: '/images/dest/ephesus.jpg',
    alt: 'The Library of Celsus at Ephesus',
    sizes: compactSizes,
  },
];

export default function HomeGuideHighlights() {
  return (
    <ul className={styles.highlights} aria-label="Featured guides" role="list">
      {guides.map((guide) => {
        const titleId = `featured-guide-${guide.id}`;
        const labelId = `${titleId}-topic`;

        return (
          <li key={guide.id} className={styles.card}>
            <Link
              href={guide.href}
              className={styles.cardLink}
              prefetch={false}
              aria-labelledby={`${labelId} ${titleId}`}
            >
              <div className={styles.photo}>
                <Image src={guide.image} alt={guide.alt} fill sizes={guide.sizes} loading="lazy" />
              </div>
              <div className={styles.copy}>
                <span id={labelId} className={styles.label}>{guide.label}</span>
                <h3 id={titleId}>{guide.title}</h3>
                <p>{guide.description}</p>
                <span className={styles.arrow} aria-hidden="true"><HomeArrow /></span>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
