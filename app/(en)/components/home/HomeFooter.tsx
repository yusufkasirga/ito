import Link from 'next/link';
import { getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import HomeArrow from './HomeArrow';
import styles from './HomeFooter.module.css';

const email = 'itineraryofturkiye@gmail.com';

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
      { label: 'Free clinic offer reading', href: '/clinic-quote-check' },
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

/** The footer of every public page. Text of other languages: lib/i18n/messages/<code>.ts (`footer`). */
export default function HomeFooter({ locale = 'en' }: { locale?: string }) {
  const t = locale === 'en' ? null : getMessages(locale)?.footer ?? null;
  const groups: readonly { title: string; links: readonly { label: string; href: string }[] }[] = t ? t.groups : directory;
  const legal: readonly { label: string; href: string; hrefLang?: string }[] = t ? t.legal : [
    { label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }, { label: 'Legal notice', href: '/legal-notice' },
  ];
  return (
    <footer className={styles.footer} lang={t ? getLocale(locale)?.tag : 'en'}>
      <div className={styles.inner}>
        <div className={styles.directory}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href={t ? t.home : '/'} aria-label={t ? t.homeLabel : 'ITO. Itinerary of Türkiye home'}>
              <span className={styles.wordmark} dir="ltr" aria-hidden="true">ito.</span>
              <span className={styles.brandName} aria-hidden="true" lang="en">Itinerary of<br />Türkiye</span>
            </Link>
            <a className={styles.email} href={`mailto:${email}`}>
              {email}<span aria-hidden="true"><HomeArrow /></span>
            </a>
          </div>

          <nav className={styles.links} aria-label={t ? t.navLabel : 'Footer navigation'}>
            {groups.map(({ title, links }) => (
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
          <small dir="ltr">© {new Date().getUTCFullYear()} <span lang="en">Itinerary of Türkiye</span></small>
          <nav className={styles.legalLinks} aria-label={t ? t.legalLabel : 'Legal'}>
            {legal.map(({ label, href, hrefLang }) => <Link href={href} hrefLang={hrefLang} prefetch={false} key={href}>{label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
