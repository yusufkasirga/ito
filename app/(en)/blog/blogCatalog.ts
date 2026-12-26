import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { BLOG_SLUG_ALIASES, getCanonicalBlogSlug } from '@/lib/blog-aliases.mjs';
import { mergedInto } from '@/lib/guide-merges.mjs';
import { CONTENT_LOCALES, CONTENT_LOCALE_PATHS, getContentArticles, type ContentArticle, type ContentLocale } from '@/lib/blog-content.mjs';
import { getLibraryArticles, healthGuideDescription } from '@/lib/library-content.mjs';
import { getGuideTopic } from '@/lib/guide-topics';
import { blogArticles, type BlogAuthor } from './blogPosts';
import { blogPosts } from '../blogs/blogData';
import { blogPostsDe } from '../blogs/blogDataDe';
import { getPublishedTranslations, type PublishedTranslation } from './publishedTranslations';

export type BlogLocale = ContentLocale | 'ru';
export const blogLocales: readonly BlogLocale[] = [...CONTENT_LOCALES, 'ru'];
const blogLocalePaths: Record<BlogLocale, string> = { ...CONTENT_LOCALE_PATHS, ru: 'ru' };

/** Shared listing metadata; each source keeps its full, original article body. */
export type BlogEntry = {
  source: 'journal' | 'guide' | 'content' | 'library' | 'translation';
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  seoTitle?: string;
  metaDescription?: string;
  cover: string;
  primaryImage: string;
  textOnly?: boolean;
  accent: string;
  dateISO: string;
  updatedISO?: string;
  readTime: string;
  author?: BlogAuthor;
  locale?: BlogLocale;
  /** Set when the guide lives outside /blog (library guides under /services and /destinations). */
  href?: string;
};

const legacyEnglishEntries: BlogEntry[] = [
  ...blogArticles.map((article): BlogEntry => ({
    source: 'journal',
    slug: article.slug,
    title: article.title,
    category: article.category,
    excerpt: article.excerpt,
    seoTitle: article.seoTitle,
    metaDescription: article.metaDescription,
    cover: article.cover,
    primaryImage: `/images/blog/${article.slug}.jpg`,
    accent: article.accent,
    dateISO: article.dateISO,
    updatedISO: article.updatedISO,
    readTime: article.readTime,
    author: article.author,
  })),
  ...blogPosts.map((post): BlogEntry => ({
    source: 'guide',
    slug: post.slug,
    title: post.title,
    category: post.category,
    excerpt: post.excerpt,
    seoTitle: post.seoTitle,
    metaDescription: post.metaDescription,
    cover: post.coverImage,
    primaryImage: post.coverImage,
    accent: '#10243a',
    dateISO: post.dateISO,
    updatedISO: post.updatedISO,
    readTime: post.readTime,
  })),
  // Owner library articles that live under /blog (services/destinations pages have their own routes).
  ...getLibraryArticles('blog').map((article): BlogEntry => ({
    source: 'library',
    slug: article.slug,
    title: article.title,
    category: article.category,
    excerpt: article.metaDescription,
    cover: article.cover,
    primaryImage: article.cover || `/images/dest/${article.slug}.jpg`,
    textOnly: article.textOnly,
    accent: '#10243a',
    dateISO: article.dateISO,
    updatedISO: article.updatedISO,
    readTime: article.readTime,
  })),
];

function contentEntry(article: ContentArticle): BlogEntry {
  return {
    source: 'content', locale: article.locale, slug: article.slug, title: article.title,
    category: article.category, excerpt: article.excerpt, cover: article.cover,
    primaryImage: article.cover, accent: '#10243a', dateISO: article.dateISO,
    updatedISO: article.updatedISO, readTime: article.readTime, author: article.author,
  };
}

function translationEntry(article: PublishedTranslation): BlogEntry {
  return {
    source: 'translation', locale: article.locale, slug: article.slug, title: article.title,
    category: article.category, excerpt: article.description, cover: article.cover,
    primaryImage: article.cover, accent: '#10243a', dateISO: article.dateISO,
    updatedISO: article.updatedISO, readTime: article.readTime, author: article.author,
  };
}

const entriesByLocale = new Map<BlogLocale, BlogEntry[]>();
const contentByLocale = new Map<BlogLocale, ContentArticle[]>(CONTENT_LOCALES.map((locale) => [locale, getContentArticles(locale).map((article) =>
  getGuideTopic(article).id === 'health' ? { ...article, excerpt: healthGuideDescription(article.excerpt) } : article,
)]));
for (const locale of blogLocales) {
  const legacyEntries: BlogEntry[] = locale === 'en' ? legacyEnglishEntries : locale === 'de'
    ? blogPostsDe.map((post) => ({
      source: 'guide', slug: post.slug, title: post.title, category: post.category, excerpt: post.excerpt,
      cover: post.coverImage, primaryImage: post.coverImage, accent: '#10243a', locale,
      dateISO: post.dateISO, updatedISO: post.updatedISO, readTime: post.readTime,
    })) : [];
  const translations = locale === 'en' ? [] : getPublishedTranslations(locale).map(translationEntry);
  const entries = [...legacyEntries, ...(contentByLocale.get(locale) ?? []).map(contentEntry), ...translations];
  const slugs = new Set<string>();
  for (const entry of entries) {
    if (slugs.has(entry.slug)) throw new Error(`Duplicate blog slug in ${locale}: ${entry.slug}. Give each article a unique URL.`);
    slugs.add(entry.slug);
  }
  const aliases = BLOG_SLUG_ALIASES.filter((alias) => alias.locale === locale);
  for (const alias of aliases) {
    if (!slugs.has(alias.slug) || !slugs.has(alias.canonicalSlug)) {
      throw new Error(`Blog alias in ${locale} must preserve its source and canonical target: ${alias.slug}`);
    }
    if (getCanonicalBlogSlug(alias.canonicalSlug, locale) !== alias.canonicalSlug) {
      throw new Error(`Blog alias chains are not allowed: ${locale}/${alias.slug}`);
    }
  }
  const canonicalEntries = entries.filter((entry) => getCanonicalBlogSlug(entry.slug, locale) === entry.slug
    && !(locale === 'en' && mergedInto(`/blog/${entry.slug}`)));
  entriesByLocale.set(locale, canonicalEntries
    .map((entry, insertionOrder) => ({ entry, insertionOrder }))
    .sort((a, b) => b.entry.dateISO.localeCompare(a.entry.dateISO) || b.insertionOrder - a.insertionOrder)
    .map(({ entry }) => getGuideTopic(entry).id === 'health' ? { ...entry, excerpt: healthGuideDescription(entry.excerpt) } : entry));
}

// Translations share the English slug and identity; no placeholder or orphan routes.
const englishSlugs = new Set(entriesByLocale.get('en')?.map(({ slug }) => slug));
for (const locale of blogLocales.filter((value) => value !== 'en')) {
  for (const article of entriesByLocale.get(locale) ?? []) {
    if (article.source === 'translation' && (!englishSlugs.has(article.slug) || article.locale !== locale)) {
      throw new Error(`Published translation does not match a canonical English article or locale: ${locale}/${article.slug}`);
    }
  }
  for (const article of contentByLocale.get(locale) ?? []) {
    if (!englishSlugs.has(article.slug)) {
      throw new Error(`Published ${locale} article has no English counterpart: ${article.slug}`);
    }
    const master = contentByLocale.get('en')?.find((entry) => entry.slug === article.slug);
    if (master && master.id !== article.id) throw new Error(`Translation ID must match English: ${locale}/${article.slug}`);
  }
}

export const blogEntries = entriesByLocale.get('en')!;

export function getBlogEntries(locale: BlogLocale = 'en') {
  return entriesByLocale.get(locale) ?? [];
}

export function getBlogEntry(slug: string, locale: BlogLocale = 'en') {
  return getBlogEntries(locale).find((entry) => entry.slug === slug);
}

export function getBlogContentArticle(locale: BlogLocale, slug: string) {
  return contentByLocale.get(locale)?.find((entry) => entry.slug === slug);
}

export function blogPath(locale: BlogLocale = 'en', slug = '') {
  const prefix = blogLocalePaths[locale];
  return `${prefix ? `/${prefix}` : ''}/blog${slug ? `/${slug}` : ''}`;
}

export function localeFromPath(value: string): BlogLocale | undefined {
  return blogLocales.find((locale) => blogLocalePaths[locale] === value);
}

export function getBlogLanguages(slug = ''): Record<string, string> {
  const canonicalSlug = getCanonicalBlogSlug(slug);
  const languages: Record<string, string> = {};
  for (const locale of blogLocales) {
    if (canonicalSlug ? getBlogEntry(canonicalSlug, locale) : getBlogEntries(locale).length) languages[locale] = `${SITE_URL}${blogPath(locale, canonicalSlug)}`;
  }
  if (languages.en) languages['x-default'] = languages.en;
  return languages;
}

export function getBlogAlternates(slug: string, locale: BlogLocale = 'en'): Metadata['alternates'] {
  const canonicalSlug = getCanonicalBlogSlug(slug, locale);
  return {
    canonical: `${SITE_URL}${blogPath(locale, canonicalSlug)}`,
    languages: getBlogLanguages(canonicalSlug),
  };
}

export function getBlogIndexAlternates(locale: BlogLocale = 'en'): Metadata['alternates'] {
  return { canonical: `${SITE_URL}${blogPath(locale)}`, languages: getBlogLanguages() };
}
