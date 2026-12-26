import { Instrument_Sans, Instrument_Serif } from 'next/font/google';
import Link from 'next/link';
import HomeFooter from '@/app/components/home/HomeFooter';
import styles from './Preview.module.css';

const display = Instrument_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const accent = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', display: 'swap', variable: '--font-accent' });

const links = [
  { label: 'The ITO List', href: '/preview#selection' },
  { label: 'How we choose', href: '/preview#method' },
  { label: 'Cities', href: '/preview#cities' },
  { label: 'Plan a trip', href: '/preview/plan' },
  { label: 'Guides', href: '/blog' },
];

/** Shared frame of the proposed structure: notice, header, page, footer. */
export default function Shell({ children, floatCta = true }: { children: React.ReactNode; floatCta?: boolean | 'mobile' }) {
  return (
    <div className={`${styles.page} ${display.variable} ${accent.variable}`}>
      <p className={styles.notice}><strong>Önizleme.</strong> Bu sayfa yayında değil ve arama motorlarına kapalı. Klinik, otel ve restoran adları örnek veridir.</p>
      <header className={styles.header}>
        <div className={styles.headerRow}>
          <Link className={styles.brand} href="/preview"><span className={styles.brandMark}>ITO</span><span className={styles.brandName}>Itinerary of Türkiye</span></Link>
          <nav className={styles.nav} aria-label="Main navigation">
            {links.map((link) => <Link key={link.href} href={link.href} prefetch={false}>{link.label}</Link>)}
          </nav>
          <Link className={styles.headerCta} href="/preview#advisor">Talk to an advisor<span aria-hidden="true">→</span></Link>
          <details className={styles.menu}>
            <summary>Menu</summary>
            <nav className={styles.menuPanel} aria-label="Main navigation">
              {links.map((link) => <Link key={link.href} href={link.href} prefetch={false}>{link.label}</Link>)}
              <Link href="/preview#advisor">Talk to an advisor</Link>
            </nav>
          </details>
        </div>
      </header>
      <main>{children}</main>
      {floatCta && <a className={`${styles.floatCta} ${floatCta === 'mobile' ? styles.floatMobile : ''}`} href="#advisor"><i aria-hidden="true" />Talk to an advisor</a>}
      <HomeFooter />
    </div>
  );
}
