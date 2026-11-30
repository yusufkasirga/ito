import 'server-only';

import { createHash } from 'node:crypto';
import { getBlogEntry, getBlogContentArticle, localeFromPath } from '@/app/blog/blogCatalog';
import { getArticle } from '@/app/blog/blogPosts';
import { getPostBySlug } from '@/app/blogs/blogData';
import { getPostBySlugDe } from '@/app/blogs/blogDataDe';
import { getLibraryArticle } from './library-content.mjs';
import type { LibrarySection } from './library-content.mjs';
import type { ContentLocale } from './blog-content.mjs';
import { validArticlePath } from './article-feedback-contract.mjs';
import type { ArticleFeedbackContext } from './article-feedback-contract.mjs';

/** A source digest changes with the actual published record, not an untrusted client date. */
export function articleFeedbackContext(path: string): ArticleFeedbackContext | null {
  if (!validArticlePath(path)) return null;
  const parts = path.split('/').filter(Boolean);
  const locale: ContentLocale | undefined = parts.length === 3 ? localeFromPath(parts[0]) : 'en';
  if (!locale) return null;
  const section = parts.at(-2)!;
  const slug = parts.at(-1)!;
  let source: unknown;
  if (section !== 'blog') {
    const article = getLibraryArticle(section as LibrarySection, slug);
    if (!article || article.plannedPath !== path || locale !== 'en') return null;
    source = article;
  } else {
    const entry = getBlogEntry(slug, locale);
    if (!entry) return null; // Includes retained redirect aliases and unpublished records.
    if (entry.source === 'content') source = getBlogContentArticle(locale, slug);
    else if (entry.source === 'library') source = getLibraryArticle('blog', slug);
    else if (entry.source === 'journal') source = locale === 'en' ? getArticle(slug) : undefined;
    else source = locale === 'en' ? getPostBySlug(slug) : locale === 'de' ? getPostBySlugDe(slug) : undefined;
  }
  if (!source) return null;
  return { path, locale, revision: createHash('sha256').update(JSON.stringify({ schema: 1, path, locale, source })).digest('hex') };
}
