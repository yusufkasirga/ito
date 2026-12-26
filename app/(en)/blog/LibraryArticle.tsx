import { DEFAULT_SHARE_IMAGE, EDITORIAL_TEAM } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import type { LibraryArticle as Article } from '@/lib/library-content.mjs';
import { librarySection } from '@/lib/library-content.mjs';
import { SITE_URL } from '@/lib/config';
import ArticleLayout, { type ArticleBlock } from './ArticleLayout';
import { relatedGuides } from './relatedGuides';
import { articleIllustration } from './articlePresentation';

const SECTION_CRUMB = {
  blog: { name: 'The Journal', path: '/blog' },
  services: { name: 'Services', path: '/services' },
  destinations: { name: 'All Türkiye Destinations', path: '/all-turkiye-destinations' },
} as const;

const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const libraryPhoto = (article: Article) => article.textOnly ? undefined : articleIllustration({ ...article, heroPrimary: '', heroFallback: article.cover });

export function libraryUrl(article: Article) {
  return `${SITE_URL}${article.plannedPath}`;
}

export function libraryMetadata(article: Article): Metadata {
  const url = libraryUrl(article);
  const photo = libraryPhoto(article);
  const images = photo ? [{ url: new URL(photo.src, SITE_URL).toString(), alt: photo.alt }] : [];
  // A guide without its own picture still needs a share image.
  const shareImages = photo ? images : [DEFAULT_SHARE_IMAGE];
  return {
    title: { absolute: article.seoTitle },
    description: article.metaDescription,
    keywords: [article.focusKeyword],
    authors: [{ name: EDITORIAL_TEAM, url: `${SITE_URL}/about` }],
    alternates: { canonical: url },
    openGraph: {
      title: article.title, description: article.metaDescription, url, siteName: 'Itinerary of Türkiye', type: 'article', locale: 'en_US',
      publishedTime: article.dateISO, modifiedTime: article.updatedISO ?? article.dateISO, images: shareImages,
    },
    twitter: { card: photo ? 'summary_large_image' : 'summary', title: article.title, description: article.metaDescription, images },
  };
}

export default function LibraryArticle({ article }: { article: Article }) {
  const url = libraryUrl(article);
  const section = librarySection(article) ?? 'blog';
  const crumb = SECTION_CRUMB[section];
  const photo = libraryPhoto(article);
  const image = photo && new URL(photo.src, SITE_URL).toString();
  const organization = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Itinerary of Türkiye', url: SITE_URL };
  const author = { '@type': 'Organization', name: EDITORIAL_TEAM, url: `${SITE_URL}/about`, parentOrganization: { '@id': organization['@id'] } };
  const jsonLd = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: article.title, description: article.metaDescription,
      ...(image ? { image } : {}), datePublished: article.dateISO, dateModified: article.updatedISO ?? article.dateISO,
      inLanguage: 'en', articleSection: article.category, keywords: article.focusKeyword,
      abstract: plain(article.quickAnswer), author, publisher: organization,
      citation: article.sources.map((s) => s.url), mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: article.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: crumb.name, item: `${SITE_URL}${crumb.path}` },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ];
  // Inline photos are placed after the 2nd and 4th section openers so they break up long text.
  const blocks: ArticleBlock[] = [];
  let h2 = 0;
  const figures = [...article.images];
  const filled = new Set<number>();
  for (const block of article.body) {
    blocks.push(block as ArticleBlock);
    if (block.type === 'h2') h2 += 1;
    if (block.type === 'p' && figures.length && (h2 === 2 || h2 === 4) && !filled.has(h2)) {
      const next = figures.shift()!;
      const creditUrl = next.sourceUrl || next.creditUrl;
      const credit = next.credit && creditUrl ? { label: next.credit, href: creditUrl } : undefined;
      blocks.push({ type: 'figure', src: next.src, alt: next.alt, credit });
      filled.add(h2);
    }
  }
  return (
    <ArticleLayout view={{
      locale: 'en', slug: article.slug, title: article.title, category: article.category, accent: '#10243a',
      heroPrimary: '', heroFallback: photo?.src ?? '', coverAlt: photo?.alt, coverPosition: article.coverPosition, textOnly: article.textOnly,
      dateISO: article.dateISO, updatedISO: article.updatedISO, readTime: article.readTime,
      author: { name: EDITORIAL_TEAM, url: '/about' },
      excerpt: article.metaDescription, section: crumb,
      quickAnswer: article.quickAnswer, coverCredit: article.coverCredit,
      blocks, faq: article.faq, sources: article.sources,
      related: relatedGuides(article.plannedPath),
      jsonLd,
    }} />
  );
}
