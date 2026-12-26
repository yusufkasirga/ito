import type { ReactNode } from 'react';
import { getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import SiteFooter from '@/app/(en)/components/SiteFooter';
import SiteHeader from '@/app/(en)/components/SiteHeader';
import styles from './Page.module.css';

/** A language code from lib/i18n/locales.mjs. */
export type PageLocale = string;

/** Header, main landmark and the shared footer for standalone pages. */
export default function PageShell({ locale = 'en', children }: { locale?: PageLocale; children: ReactNode }) {
  return (
    <div className={styles.page} lang={getLocale(locale)?.tag ?? locale}>
      <a className={styles.skip} href="#page-content">{getMessages(locale)?.home?.skip ?? 'Skip to content'}</a>
      <SiteHeader locale={locale} />
      <main id="page-content" tabIndex={-1}>{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}

export { default as PageArrow } from '@/app/(en)/components/home/HomeArrow';
export { styles as pageStyles };
