import type { ReactNode } from 'react';
import { getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import SiteFooter from '@/app/(en)/components/SiteFooter';
import Shell from '@/app/(en)/preview/Shell';
import styles from './Page.module.css';

/** A language code from lib/i18n/locales.mjs. */
export type PageLocale = string;

/** The shared frame (see preview/Shell) with this family's stylesheet, skip link and translated footer. */
export default function PageShell({ locale = 'en', children }: { locale?: PageLocale; children: ReactNode }) {
  return (
    <Shell live locale={locale} className={styles.page} lang={getLocale(locale)?.tag ?? locale} mainId="page-content"
      skip={<a className={styles.skip} href="#page-content">{getMessages(locale)?.home?.skip ?? 'Skip to content'}</a>}
      footer={<SiteFooter locale={locale} />}>
      {children}
    </Shell>
  );
}

export { default as PageArrow } from '@/app/(en)/components/home/HomeArrow';
export { styles as pageStyles };
