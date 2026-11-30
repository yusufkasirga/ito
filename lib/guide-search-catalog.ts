import type { BlogEntry } from '@/app/blog/blogCatalog';
import { blogArticles } from '@/app/blog/blogPosts';
import { blogPosts } from '@/app/blogs/blogData';
import { destinations } from '@/app/destinations/destinationData';
import { getContentArticles } from './blog-content.mjs';
import { getLibraryArticles } from './library-content.mjs';
import { getGuideTopic, type GuideTopicId } from './guide-topics';

export type GuideSearchEntry = BlogEntry & {
  href: string;
  resourceType: 'Guide' | 'Destination' | 'Travel reference' | 'Planning service' | 'Tool' | 'Help';
  searchText?: string;
  searchKeywords?: string;
  topic?: GuideTopicId;
};

function blockText(blocks: readonly unknown[]): string {
  return blocks.map((block) => {
    if (typeof block === 'string') return block;
    if (!block || typeof block !== 'object') return '';
    const value = block as { text?: string; items?: string[]; head?: string[]; rows?: string[][] };
    return value.text ?? value.items?.join(' ') ?? [...(value.head ?? []), ...(value.rows?.flat() ?? [])].join(' ');
  }).join(' ');
}

export function guideIndexEntries(entries: readonly BlogEntry[]): GuideSearchEntry[] {
  return entries.map((entry) => ({ ...entry, href: `/blog/${entry.slug}`, resourceType: 'Guide' }));
}

const catalogs = new WeakMap<readonly BlogEntry[], GuideSearchEntry[]>();

export function getGuideReferenceEntries(entries: readonly BlogEntry[]): GuideSearchEntry[] {
  return getGuideSearchCatalog(entries)
    .filter((entry) => entry.source === 'library' && entry.resourceType === 'Travel reference')
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

/** English query catalog only. The unfiltered collection keeps the original guide catalog. */
export function getGuideSearchCatalog(entries: readonly BlogEntry[]): GuideSearchEntry[] {
  const cached = catalogs.get(entries);
  if (cached) return cached;
  const library = getLibraryArticles();
  const bodyBySlug = new Map<string, string>([
    ...blogArticles.map((article): [string, string] => [article.slug, blockText(article.body)]),
    ...blogPosts.map((article): [string, string] => [article.slug, article.content.join(' ')]),
    ...library.filter((article) => article.plannedPath.startsWith('/blog/')).map((article): [string, string] => [article.slug, `${article.quickAnswer} ${blockText(article.body)} ${article.faq.map((faq) => `${faq.q} ${faq.a}`).join(' ')}`]),
    ...getContentArticles('en').map((article): [string, string] => [article.slug, blockText(article.body)]),
  ]);
  const blog = guideIndexEntries(entries).map((entry) => ({ ...entry, searchText: bodyBySlug.get(entry.slug) ?? '' }));
  const references: GuideSearchEntry[] = library.filter((article) => !article.plannedPath.startsWith('/blog/')).map((article) => ({
    source: 'library', slug: article.slug, title: article.title, category: article.category,
    excerpt: article.metaDescription, cover: article.cover, primaryImage: article.cover, accent: '#10243a',
    dateISO: article.dateISO, updatedISO: article.updatedISO, readTime: article.readTime,
    href: article.plannedPath, resourceType: 'Travel reference',
    searchText: `${article.quickAnswer} ${blockText(article.body)} ${article.faq.map((faq) => `${faq.q} ${faq.a}`).join(' ')}`,
  }));
  const cities: GuideSearchEntry[] = destinations.map((destination) => ({
    source: 'guide', slug: destination.slug, title: `${destination.name} destination guide`, category: 'Destinations',
    excerpt: destination.tagline, cover: destination.cover, primaryImage: destination.cover, accent: destination.accent,
    dateISO: '', readTime: '', href: `/destinations/${destination.slug}`, resourceType: 'Destination', topic: 'destinations',
    searchText: `${destination.intro.join(' ')} ${Object.values(destination.practical).join(' ')} ${destination.attractions.map((place) => `${place.name} ${place.desc}`).join(' ')} ${destination.faq.map((faq) => `${faq.q} ${faq.a}`).join(' ')}`,
  }));
  const page = (slug: string, title: string, excerpt: string, resourceType: GuideSearchEntry['resourceType'], topic: GuideTopicId, searchKeywords = ''): GuideSearchEntry => ({
    source: 'guide', slug, title, excerpt, category: topic, cover: '', primaryImage: '', accent: '#10243a', dateISO: '', readTime: '',
    href: `/${slug}`, resourceType, topic, searchKeywords,
  });
  const tools = [
    page('urgent-help', 'Urgent help in Türkiye', 'Emergency contacts and official consular help, including what to do about a lost passport.', 'Help', 'planning', 'police ambulance fire emergency embassy consulate 112 lost passport'),
    page('destinations/compare', 'Compare Türkiye destinations', 'Compare Istanbul, Cappadocia, Antalya and Bodrum: experiences, bases and practical trade-offs.', 'Tool', 'destinations', 'choose city destination compare comparison'),
    page('all-turkiye-destinations', 'All Türkiye destinations', 'Browse the destination collection to find a starting point for your visit.', 'Destination', 'destinations'),
    page('services/tourism', 'Private journey planning in Türkiye', 'See what is included in a personal planning brief for your route, stays, guides and transfers. The scope and ITO service fee are agreed separately.', 'Planning service', 'destinations', 'private travel trip itinerary planning'),
    page('services/medical-tourism', 'Health travel guides for Türkiye', 'General information only: checking public provider registers, reading quotes and preparing follow-up questions for your own clinical team.', 'Travel reference', 'health', 'medical clinic provider travel information'),
    page('how-we-work', 'How ITO works and service fees', 'See what the ITO service fee covers, what affects it and when the scope and fee are agreed.', 'Planning service', 'planning', 'advice consultation cost fee charge'),
    page('standard', 'ITO standards and provider review', 'See who pays ITO for private trip planning and how we handle provider commissions. ITO does not accept clinic referrals.', 'Travel reference', 'health', 'clinic selection licence credentials verify client paid independent'),
    page('contact', 'Contact Itinerary of Türkiye', 'Share what brings you to Türkiye and the part you would like help planning.', 'Help', 'planning', 'contact enquiry email message'),
  ];
  const seen = new Set<string>();
  const catalog = [...blog, ...references, ...cities, ...tools].filter((entry) => {
    const href = entry.href.replace(/\/$/, '');
    if (seen.has(href)) return false;
    seen.add(href);
    return true;
  });
  for (const entry of catalog) {
    entry.topic ??= getGuideTopic(entry).id;
    if (/\bairport\b/i.test(entry.title)) entry.searchKeywords = `${entry.searchKeywords ?? ''} flight arrival departure transport`;
    if (entry.href === '/blog/medical-travel-insurance-turkey') {
      entry.searchKeywords = 'separate medical travel insurance policy cover exclusions';
    }
  }
  catalogs.set(entries, catalog);
  return catalog;
}
