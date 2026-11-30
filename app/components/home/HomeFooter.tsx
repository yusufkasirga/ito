import Image from 'next/image';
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
      <section className={styles.invitation} id="contact" aria-labelledby="home-contact-title">
        <div className={styles.backdrop} aria-hidden="true">
          <Image src="/images/dest/antalya.jpg" alt="" fill sizes="100vw" />
        </div>
        <div className={styles.invitationContent}>
          <div className={styles.invitationCopy}>
            <h2 id="home-contact-title">A trip to Türkiye<br />shaped around you.</h2>
            <p>Tell us which parts of your private trip you would like help planning.</p>
          </div>
          <Link className={styles.action} href="/services/tourism#enquire" prefetch={false}>
            Plan my private trip <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <div className={styles.inner}>
        <div className={styles.directory}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href="/" aria-label="Itinerary of Türkiye home">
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
