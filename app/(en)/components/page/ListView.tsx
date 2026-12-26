import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_URL } from '@/lib/config';
import { getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import { getListEntries, getScan, listCategories } from '@/lib/ito-list';
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from '@/lib/seo/identity';
import { getStaticPageAlternates } from '@/lib/site-seo';
import PageShell, { pageStyles as s } from './PageShell';
import { PageCta, PageHero } from './PageBlocks';
import local from './ListView.module.css';

// The ITO List in a language other than English: what the list is, the two
// tiers and the places by category. Text comes from lib/i18n/messages/<code>.ts
// (`itoList`); the records come from content/ito-list and are not translated,
// so each place links to its English profile and says so.

export const listText = (locale: string) => getMessages(locale)?.itoList;

export function listMetadata(locale: string): Metadata {
  const text = listText(locale);
  if (!text) return {};
  const { title, description } = text.meta;
  const path = `/${locale}/the-ito-list`;
  return {
    title,
    description,
    alternates: getStaticPageAlternates(path),
    openGraph: { title, description, url: `${SITE_URL}${path}`, siteName: SITE_NAME, type: 'website', locale: getLocale(locale)?.og, images: [DEFAULT_SHARE_IMAGE] },
  };
}

export default function ListView({ locale }: { locale: string }) {
  const text = listText(locale);
  if (!text) return null;
  const tag = getLocale(locale)?.tag ?? locale;
  const entries = getListEntries();
  const scan = getScan();
  const examined = scan.categories.reduce((sum, row) => sum + row.examined, 0);
  const leftOut = scan.categories.reduce((sum, row) => sum + row.eliminated.reduce((n, item) => n + item.count, 0), 0);
  const updated = new Date(`${scan.updatedISO}T00:00:00Z`).toLocaleDateString(tag, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const english = <span className={s.languageTag} lang="en">English</span>;

  return (
    <PageShell locale={locale}>
      <PageHero eyebrow={text.eyebrow} title={<span dir="ltr" lang="en">The ITO List</span>} lede={text.lede}>
        <dl className={local.stats}>
          <div><dt>{text.stats.examined}</dt><dd>{examined}</dd></div>
          <div><dt>{text.stats.published}</dt><dd>{entries.length}</dd></div>
          <div><dt>{text.stats.leftOut}</dt><dd>{leftOut}</dd></div>
        </dl>
        <p className={s.small}>{text.note.replace('{date}', updated)}</p>
      </PageHero>

      <section className={`${s.wrap} ${s.section}`}>
        <dl className={local.tiers}>
          <div><dt className={local.tierList}>{text.tiers.list.label}</dt><dd>{text.tiers.list.meaning}</dd></div>
          <div><dt className={local.tierReviewed}>{text.tiers.reviewed.label}</dt><dd>{text.tiers.reviewed.meaning}</dd></div>
        </dl>
        <p className={s.small}>{text.profiles}</p>

        {listCategories.map((category) => {
          const rows = entries.filter((entry) => entry.category === category.id);
          if (!rows.length) return null;
          const copy = text.categories[category.id];
          return (
            <div className={local.category} key={category.id} id={category.id}>
              <h2>{copy.label}</h2>
              <p className={s.muted}>{copy.lede}</p>
              <ul className={local.rows}>
                {rows.map((entry) => (
                  <li key={entry.id}>
                    <Link href={`/the-ito-list/${entry.id}`} hrefLang="en" prefetch={false}>
                      <span className={entry.tier === 'list' ? local.tierList : local.tierReviewed}>{text.tiers[entry.tier].label}</span>
                      <b dir="ltr" lang="en">{entry.name}</b>
                      <span className={local.meta} dir="ltr" lang="en">{entry.district}, {entry.city}</span>
                      {english}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <div className={local.category}>
          <h2>{text.leftOut.title}</h2>
          <p className={s.muted}>{text.leftOut.text} <Link href="/the-ito-list#left-out" hrefLang="en"><span dir="ltr" lang="en">The ITO List</span>{english}</Link></p>
        </div>
        <p className={s.footnote}>{text.byline}</p>
      </section>

      <PageCta title={<>{text.cta.title[0]}{text.cta.title[0] && ' '}<em>{text.cta.title[1]}</em></>} text={text.cta.text} href={text.cta.href} action={text.cta.action} />
    </PageShell>
  );
}
