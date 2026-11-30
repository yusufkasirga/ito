import Link from 'next/link';
import HomeArrow from './HomeArrow';
import styles from './HomeFooter.module.css';

const email = 'info@itineraryofturkiye.com';

const directory = [
  {
    title: 'Explore Türkiye',
    links: [
      { label: 'Istanbul itineraries', href: '/blog/istanbul-itinerary-3-5-7-days' },
      { label: 'Compare destinations', href: '/destinations/compare' },
      { label: 'All travel guides', href: '/blog' },
      { label: 'Health travel guides', href: '/services/medical-tourism' },
    ],
  },
  {
    title: 'Plan with ITO',
    links: [
      { label: 'Private journeys', href: '/services/tourism' },
      { label: 'Scope and service fees', href: '/how-we-work' },
    ],
  },
  {
    title: 'Help and standards',
    links: [
      { label: 'Provider review criteria', href: '/standard' },
      { label: 'Editorial policy', href: '/editorial-policy' },
      { label: 'Ask a general question', href: '/contact' },
      { label: 'Urgent help', href: '/urgent-help' },
    ],
  },
];

export default function HomeFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.directory}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href="/" aria-label="ITO. Itinerary of Türkiye home">
              <span className={styles.wordmark} aria-hidden="true">ito.</span>
              <span className={styles.brandName} aria-hidden="true">Itinerary of<br />Türkiye</span>
            </Link>
            <a className={styles.email} href={`mailto:${email}`}>
              {email}<span aria-hidden="true"><HomeArrow /></span>
            </a>
          </div>

          <nav className={styles.links} aria-label="Footer navigation">
            {directory.map(({ title, links }) => (
              <div className={styles.linkGroup} key={title}>
                <h3>{title}</h3>
                <ul>
                  {links.map(({ label, href }) => (
                    <li key={href}><Link href={href} prefetch={false}>{label}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={styles.legal}>
          <small>© {new Date().getUTCFullYear()} Itinerary of Türkiye</small>
          <nav className={styles.legalLinks} aria-label="Legal">
            <Link href="/privacy" prefetch={false}>Privacy</Link>
            <Link href="/terms" prefetch={false}>Terms</Link>
            <Link href="/legal-notice" prefetch={false}>Legal notice</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
