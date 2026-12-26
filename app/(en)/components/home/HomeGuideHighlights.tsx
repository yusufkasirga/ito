import Image from 'next/image';
import Link from 'next/link';
import HomeArrow from '@/app/(en)/components/home/HomeArrow';
import styles from './HomeGuideHighlights.module.css';

const featureSizes = '(max-width: 760px) calc(100vw - 36px), (max-width: 1080px) calc(54vw - 37px), (max-width: 1432px) calc(54vw - 59px), 716px';
const compactSizes = '(max-width: 760px) calc(33vw - 12px), (max-width: 1080px) calc(18vw - 13px), (max-width: 1432px) calc(18vw - 19px), 235px';

// The three local photo sources are recorded in docs/launch/image-credits.md.
const guides = [
  {
    label: 'Cappadocia',
    title: 'Which village should you stay in?',
    description: 'Compare five base towns for walks, views and airport transfers.',
    href: '/blog/cappadocia-where-to-stay-base-town',
    image: '/images/home/uchisar-guide.webp',
    sizes: featureSizes,
  },
  {
    label: 'The coast',
    title: 'Where should you stay on the coast?',
    description: 'Compare Fethiye, Kaş and Bodrum for pace, beaches and transfers.',
    href: '/blog/fethiye-vs-kas-vs-bodrum',
    image: '/images/dest/fethiye.jpg',
    sizes: compactSizes,
  },
  {
    label: 'When to go',
    title: 'Türkiye, month by month',
    description: 'Compare weather and crowds in Istanbul, Cappadocia and on the coast.',
    href: '/blog/best-time-to-visit-turkiye-month-by-month',
    image: '/images/dest/ephesus.jpg',
    sizes: compactSizes,
  },
];

export default function HomeGuideHighlights() {
  return (
    <ul className={styles.highlights} aria-label="Featured guides" role="list">
      {guides.map((guide) => (
        <li key={guide.href} className={styles.card}>
          <Link href={guide.href} className={styles.cardLink} prefetch={false}>
            <div className={styles.photo}>
              <Image src={guide.image} alt="" fill sizes={guide.sizes} loading="lazy" />
            </div>
            <div className={styles.copy}>
              <span className={styles.label}>{guide.label}</span>
              <h3>{guide.title}</h3>
              <p>{guide.description}</p>
              <span className={styles.arrow} aria-hidden="true"><HomeArrow /></span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
