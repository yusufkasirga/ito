import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { blogPath, getBlogAlternates, getBlogEntries } from './blogCatalog';
import { blogCopy } from './contentPresentation';
import ArticleLayout, { relatedEntries } from './ArticleLayout';
import type { PublishedTranslation } from './publishedTranslations';

export function translationMetadata(article: PublishedTranslation): Metadata {
  const canonical = new URL(blogPath(article.locale, article.slug), SITE_URL).href;
  const image = new URL(article.cover, SITE_URL).href;
  return {
    title: article.seoTitle,
    description: article.description,
    alternates: getBlogAlternates(article.slug, article.locale),
    authors: [{ name: article.author.name, url: new URL(article.author.url, SITE_URL).href }],
    openGraph: {
      type: 'article', title: article.title, description: article.description, url: canonical,
      locale: blogCopy[article.locale].ogLocale, siteName: 'Itinerary of Türkiye',
      images: [{ url: image, alt: article.coverAlt }],
      publishedTime: article.dateISO, modifiedTime: article.updatedISO ?? article.dateISO,
    },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images: [image] },
  };
}

export default function TranslatedBlogArticle({ article }: { article: PublishedTranslation }) {
  const canonical = new URL(blogPath(article.locale, article.slug), SITE_URL).href;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: new URL(article.cover, SITE_URL).href,
    datePublished: article.dateISO,
    dateModified: article.updatedISO ?? article.dateISO,
    inLanguage: article.locale,
    articleSection: article.category,
    author: { '@type': 'Organization', name: article.author.name, url: new URL(article.author.url, SITE_URL).href },
    publisher: { '@id': `${SITE_URL}/#organization` },
    citation: article.sources.map(({ url }) => url),
    mainEntityOfPage: canonical,
  };

  return <ArticleLayout view={{
    locale: article.locale, slug: article.slug, title: article.title, category: article.category, accent: '#10243a',
    heroPrimary: article.cover, heroFallback: article.cover, heroAlt: article.coverAlt, heroCaption: article.coverCaption,
    dateISO: article.dateISO, updatedISO: article.updatedISO, readTime: article.readTime, author: article.author,
    excerpt: article.description, quickAnswer: article.quickAnswer, blocks: article.body, faq: article.faq, sources: article.sources,
    related: relatedEntries(getBlogEntries(article.locale), article.slug, article.category),
    jsonLd: [jsonLd],
  }} />;
}
