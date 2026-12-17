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

type FooterLocale = 'en' | 'de' | 'ru';

const localized = {
  de: {
    home: '/de', homeLabel: 'ITO. Itinerary of Türkiye, Startseite', navLabel: 'Fußzeile', legalLabel: 'Rechtliches',
    groups: [
      { title: 'Türkei entdecken', links: [{ label: 'Deutschsprachige Ratgeber', href: '/de/blog' }, { label: 'Weitere Reisethemen', href: '/de/future-services' }] },
      { title: 'Mit ITO planen', links: [{ label: 'Leistungen', href: '/de/services' }, { label: 'Kontakt', href: '/de#contact' }] },
      { title: 'Über ITO', links: [{ label: 'Über uns', href: '/de/about' }, { label: 'Referenzen', href: '/de/testimonials' }] },
    ],
    legal: [{ label: 'Datenschutz', href: '/de/privacy' }, { label: 'AGB', href: '/de/terms' }, { label: 'Impressum', href: '/de/impressum' }],
  },
  ru: {
    home: '/ru', homeLabel: 'ITO. Itinerary of Türkiye, главная', navLabel: 'Нижнее меню', legalLabel: 'Правовая информация',
    groups: [
      { title: 'О Турции', links: [{ label: 'Статьи', href: '/ru/blog' }, { label: 'Другие темы поездок', href: '/ru/future-services' }] },
      { title: 'Планирование с ITO', links: [{ label: 'Услуги', href: '/ru/services' }, { label: 'Контакты', href: '/ru#contact' }] },
      { title: 'Об ITO', links: [{ label: 'О нас', href: '/ru/about' }] },
    ],
    legal: [{ label: 'Конфиденциальность (на английском)', href: '/privacy', hrefLang: 'en' }, { label: 'Условия (на английском)', href: '/terms', hrefLang: 'en' }, { label: 'Информация о компании (на английском)', href: '/legal-notice', hrefLang: 'en' }],
  },
} as const;

export default function HomeFooter({ locale = 'en' }: { locale?: FooterLocale }) {
  const t = locale === 'en' ? null : localized[locale];
  const groups: readonly { title: string; links: readonly { label: string; href: string }[] }[] = t ? t.groups : directory;
  const legal: readonly { label: string; href: string; hrefLang?: string }[] = t ? t.legal : [
    { label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }, { label: 'Legal notice', href: '/legal-notice' },
  ];
  return (
    <footer className={styles.footer} lang={locale}>
      <div className={styles.inner}>
        <div className={styles.directory}>
          <div className={styles.brandBlock}>
            <Link className={styles.brand} href={t ? t.home : '/'} aria-label={t ? t.homeLabel : 'ITO. Itinerary of Türkiye home'}>
              <span className={styles.wordmark} aria-hidden="true">ito.</span>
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
          <small>© {new Date().getUTCFullYear()} <span lang="en">Itinerary of Türkiye</span></small>
          <nav className={styles.legalLinks} aria-label={t ? t.legalLabel : 'Legal'}>
            {legal.map(({ label, href, hrefLang }) => <Link href={href} hrefLang={hrefLang} prefetch={false} key={href}>{label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
