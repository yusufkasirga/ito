import records from '@/content/article-translations/published.json';
import type { BlogLocale } from './blogCatalog';
import type { ArticleBlock, ArticleSource } from './articlePresentation';

export type PublishedTranslation = {
  schemaVersion: 1;
  status: 'published';
  locale: Exclude<BlogLocale, 'en'>;
  slug: string;
  sourcePath: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  dateISO: string;
  updatedISO?: string;
  readTime: string;
  cover: string;
  coverAlt: string;
  coverCaption: string;
  author: { name: string; url: string };
  quickAnswer?: string;
  body: ArticleBlock[];
  faq: { q: string; a: string }[];
  sources: ArticleSource[];
};

const publishedLocales = new Set(['de', 'es', 'ko', 'ru', 'zh-CN']);
const safeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const byLocale = new Map<BlogLocale, Map<string, PublishedTranslation>>();

for (const row of records) {
  const identity = `${row.locale}/${row.slug}`;
  if (row.schemaVersion !== 1 || row.status !== 'published' || !publishedLocales.has(row.locale)
    || !safeSlug.test(row.slug) || row.sourcePath !== `/blog/${row.slug}`
    || ![row.title, row.seoTitle, row.description, row.category, row.readTime, row.coverAlt].every((value) => value.trim())
    || !row.cover.startsWith('/') || row.cover.startsWith('//')
    || !row.author.url.startsWith('/') || row.author.url.startsWith('//')
    || !row.body.length || !row.sources.length) {
    throw new Error(`Invalid public guide translation: ${identity}`);
  }
  const article = row as PublishedTranslation;
  const entries = byLocale.get(article.locale) ?? new Map<string, PublishedTranslation>();
  if (entries.has(article.slug)) throw new Error(`Duplicate public guide translation: ${identity}`);
  entries.set(article.slug, article);
  byLocale.set(article.locale, entries);
}

export function getPublishedTranslations(locale: BlogLocale): PublishedTranslation[] {
  return [...(byLocale.get(locale)?.values() ?? [])];
}

export function getPublishedTranslation(locale: BlogLocale, slug: string): PublishedTranslation | undefined {
  return byLocale.get(locale)?.get(slug);
}
