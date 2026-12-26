import { Instrument_Sans, Instrument_Serif } from 'next/font/google';
import HomeFooter from '@/app/(en)/components/home/HomeFooter';
import SiteHeader from '@/app/(en)/components/SiteHeader';
import { whatsAppUrl } from '@/lib/config';
import Motion from './Motion';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

const display = Instrument_Sans({ subsets: ['latin'], display: 'swap', variable: '--font-display' });
const accent = Instrument_Serif({ subsets: ['latin'], weight: '400', style: 'italic', display: 'swap', variable: '--font-accent' });

/**
 * Shared frame of the new structure: header, page, footer. On the public site
 * (`live`) it links to published pages only and leaves the floating enquiry to
 * the site-wide one; in the preview it also carries the notice and the dock.
 * A page in another language (`locale`) keeps the site's own translated header
 * over the opening picture and brings its own footer.
 */
export default function Shell({ children, enquiryHref = '#advisor', live = false, locale = 'en', className = '', lang, mainId, mainClassName, skip, footer, dock = !live, dockText = homeText.dock }: {
  children: React.ReactNode; enquiryHref?: string; live?: boolean; locale?: string;
  /** For pages that keep their own stylesheet, skip link, main landmark id and translated footer. */
  /** The floating contact bar. On by default in the preview; the home page asks for it. */
  dock?: boolean;
  dockText?: HomeText['dock'];
  className?: string; lang?: string; mainId?: string; mainClassName?: string; skip?: React.ReactNode; footer?: React.ReactNode;
}) {
  const translated = locale !== 'en';
  const advisor = live ? '#advisor' : '/preview#advisor';
  return (
    <div className={`${styles.page} ${display.variable} ${accent.variable} ${className}`} lang={lang} data-motion-root>
      {skip}
      <Motion />
      {!live && <p className={styles.notice}><strong>Önizleme.</strong> Bu sayfa yayında değil ve arama motorlarına kapalı. Klinik, otel ve restoran adları örnek veridir.</p>}
      <SiteHeader locale={locale} planningLink={translated ? undefined : { href: advisor, label: 'Talk to an advisor' }} />
      <main id={mainId} className={mainClassName} tabIndex={mainId ? -1 : undefined}>{children}</main>
      {dock && <nav className={styles.dock} aria-label={dockText.label}>
        <a href={whatsAppUrl(dockText.whatsapp)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-2.9-.4-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.300-.4.700-1.300.100-.200 0-.300 0-.500l-.800-1.900c-.200-.500-.400-.400-.600-.400h-.500c-.200 0-.500.100-.700.300-.900.900-1.100 2.100-.300 3.600 1.500 2.600 3.200 4.200 6.100 5.200.900.300 1.800.200 2.400-.300.500-.400.800-1 .900-1.500 0-.300 0-.500-.300-.600Z" /></svg>
          <span>WhatsApp</span>
        </a>
        <a href="mailto:itineraryofturkiye@gmail.com" aria-label={dockText.email}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" d="M3.500 6.500h17v11h-17zM4 7l8 6.500L20 7" /></svg>
          <span>{dockText.email}</span>
        </a>
        <a className={styles.dockMain} href={enquiryHref}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" d="M4 12 20 4l-5 16-3.200-6.200L4 12Zm7.800 1.800L20 4" /></svg>
          <span>{dockText.enquiry}</span>
        </a>
      </nav>}
      {footer ?? (!translated && <HomeFooter />)}
    </div>
  );
}
