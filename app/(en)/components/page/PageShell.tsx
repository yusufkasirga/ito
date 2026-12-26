import type { ReactNode } from 'react';
import SiteFooter from '@/app/(en)/components/SiteFooter';
import SiteHeader from '@/app/(en)/components/SiteHeader';
import styles from './Page.module.css';

export type PageLocale = 'en' | 'de' | 'ru';

const skipLabel: Record<PageLocale, string> = {
  en: 'Skip to content',
  de: 'Zum Inhalt springen',
  ru: 'Перейти к содержанию',
};

/** Header, main landmark and the shared footer for standalone pages. */
export default function PageShell({ locale = 'en', children }: { locale?: PageLocale; children: ReactNode }) {
  return (
    <div className={styles.page} lang={locale}>
      <a className={styles.skip} href="#page-content">{skipLabel[locale]}</a>
      <SiteHeader locale={locale} />
      <main id="page-content" tabIndex={-1}>{children}</main>
      <SiteFooter locale={locale} />
    </div>
  );
}

export { default as PageArrow } from '@/app/(en)/components/home/HomeArrow';
export { styles as pageStyles };
