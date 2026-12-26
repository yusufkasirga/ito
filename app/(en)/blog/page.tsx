import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { getGuideReferenceEntries, getGuideSearchCatalog, guideIndexEntries, type GuideSearchEntry } from '@/lib/guide-search-catalog';
import {
  GUIDE_HEALTH_FOCUSES,
  GUIDE_TOPICS,
  getGuideListing,
  getGuideTopic,
  guideListingHref,
  type GuideSearchParams,
  type GuideTopicId,
} from '@/lib/guide-topics';
import SiteFooter from '@/app/(en)/components/SiteFooter';
import SiteHeader from '@/app/(en)/components/SiteHeader';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import { articleIllustration } from '@/app/(en)/blog/articlePresentation';
import { blogEntries, getBlogIndexAlternates } from '@/app/(en)/blog/blogCatalog';
import BlogLanguageLinks from '@/app/(en)/blog/BlogLanguageLinks';
import styles from '@/app/(en)/blog/GuideIndex.module.css';

const openGraph = {
  title: 'Türkiye Guides — Itinerary of Türkiye',
  description: 'Find the answer for your visit: health journeys, places to go and practical planning in Türkiye.',
  type: 'website',
  locale: 'en_US',
} as const;

const indexMetadata: Metadata = {
  title: 'Türkiye Guides — Itinerary of Türkiye',
  description: 'Find guides for health journeys, private trips and longer stays in Türkiye. Browse destinations, experiences, travel planning, seasons and business visits.',
  alternates: getBlogIndexAlternates(),
  openGraph: { ...openGraph, url: `${SITE_URL}/blog`, alternateLocale: 'de_DE' },
};

type GuideIndexProps = { searchParams: Promise<GuideSearchParams> };

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function guideCollection(params: GuideSearchParams) {
  return first(params.collection) === 'references' ? 'references' : undefined;
}

export async function generateMetadata({ searchParams }: GuideIndexProps): Promise<Metadata> {
  const params = await searchParams;
  const collection = guideCollection(params);
  const filtered = ['q', 'topic', 'focus'].some((key) => Boolean(first(params[key])?.trim()));
  const page = filtered ? 1 : getGuideListing(
    collection ? getGuideReferenceEntries(blogEntries) : guideIndexEntries(blogEntries), params,
  ).page;

  if (!filtered && !collection && page === 1) return indexMetadata;

  const canonical = `${SITE_URL}${guideListingHref({ collection, page })}`;
  return {
    ...indexMetadata,
    alternates: { canonical },
    openGraph: { ...openGraph, url: canonical },
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
  };
}

const TOPIC_VISUALS: Record<GuideTopicId, string> = {
  health: '/images/home/aesthetic-clinic.jpg',
  destinations: '/images/home/uchisar-guide.webp',
  experiences: '/images/home/turkish-breakfast.jpg',
  planning: '/images/hero-tram-1000x1250.jpg',
  seasons: '/images/dest/antalya.jpg',
  business: '/images/dest/ankara.jpg',
};

function publishedDate(dateISO: string) {
  const date = new Date(dateISO.length === 10 ? `${dateISO}T12:00:00Z` : dateISO);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
}

const RESOURCE_ACTIONS: Record<GuideSearchEntry['resourceType'], string> = {
  Guide: 'Read guide',
  Destination: 'Explore destination',
  'Travel reference': 'Read reference',
  'Planning service': 'View details',
  Tool: 'Open comparison',
  Help: 'View help',
};

function GuideCard({ entry, featured }: { entry: GuideSearchEntry; featured: boolean }) {
  const topic = getGuideTopic(entry);
  const visual = entry.textOnly ? undefined : articleIllustration({ ...entry, heroPrimary: entry.primaryImage, heroFallback: entry.cover });
  const date = publishedDate(entry.dateISO);
  const photoSizes = featured
    ? '(max-width: 620px) calc(100vw - 36px), (max-width: 1000px) 50vw, (max-width: 1200px) 33vw, 64vw'
    : '(max-width: 620px) calc(100vw - 36px), (max-width: 1000px) 50vw, 33vw';
  return (
    <article className={styles.card}>
      <Link href={entry.href} prefetch={false} className={styles.cardLink}>
        {visual && <div className={styles.cardImage}>
          <EditorialPhoto className={photoStyles.cover} src={visual.src} alt="" position={visual.position} sizes={photoSizes} />
          <span className={styles.cardTopic}>{topic.label}</span>
        </div>}
        <div className={styles.cardBody}>
          {(entry.textOnly || entry.resourceType !== 'Guide') && <p className={styles.resourceType}>{entry.textOnly ? topic.label : entry.resourceType}</p>}
          <h3>{entry.title}</h3>
          <p className={styles.excerpt}>{entry.excerpt}</p>
          <div className={styles.cardMeta}>
            {date && <span>Published <time dateTime={entry.dateISO}>{date}</time></span>}
            {entry.readTime && <span>{entry.readTime}</span>}
          </div>
          <span className={styles.readGuide}>{RESOURCE_ACTIONS[entry.resourceType]}</span>
        </div>
      </Link>
    </article>
  );
}

export default async function BlogIndex({ searchParams }: GuideIndexProps) {
  const params = await searchParams;
  const query = first(params.q)?.trim();
  const collection = guideCollection(params);
  const referenceMode = collection === 'references';
  const entries = referenceMode ? getGuideReferenceEntries(blogEntries)
    : query ? getGuideSearchCatalog(blogEntries) : guideIndexEntries(blogEntries);
  const listing = getGuideListing(entries, params);
  const activeTopic = GUIDE_TOPICS.find((topic) => topic.id === listing.topic);
  const activeFocus = GUIDE_HEALTH_FOCUSES.find((focus) => focus.id === listing.focus);
  const isUnfiltered = !referenceMode && !listing.q && !listing.topic;
  const browseHref = guideListingHref({ collection });
  const resultNoun = listing.q ? 'result' : referenceMode ? 'reference' : 'guide';
  const pageNumbers = [...new Set([1, listing.page - 1, listing.page, listing.page + 1, listing.pageCount])]
    .filter((page) => page > 0 && page <= listing.pageCount).sort((a, b) => a - b);
  const pageHref = (page: number) => `${guideListingHref({ ...listing, collection, page })}#guide-results`;

  return (
    <>
    <main className={`${styles.page} ${!isUnfiltered ? styles.filtered : ''}`}>
      <SiteHeader />
      <div className={styles.wrap}>
        <section className={styles.intro} aria-labelledby="guides-title">
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>The Türkiye guide collection</p>
            <h1 id="guides-title">{referenceMode ? 'Travel reference library' : isUnfiltered ? 'Find a guide for your visit.' : activeTopic?.label ?? 'Search the guides'}</h1>
            <p className={styles.lede}>{isUnfiltered
              ? 'A health journey, a private escape or a longer stay. Start with what you need to know, then explore the details that shape your trip.'
              : activeTopic?.description ?? (referenceMode
                ? 'Look up detailed articles on destinations, everyday travel and health journeys.'
                : 'Find the places, practical details and planning decisions that matter for your visit.')}</p>
            <form id="guide-search" method="get" action="/blog" className={styles.searchForm} role="search" aria-label={referenceMode ? 'Search the travel reference library' : 'Search Türkiye guides'}>
              {referenceMode && <input type="hidden" name="collection" value="references" />}
              <div className={styles.searchField}>
                <label htmlFor="guide-query">{referenceMode ? 'Search references' : 'Search guides'}</label>
                <input id="guide-query" type="search" name="q" defaultValue={listing.q} maxLength={160}
                  placeholder="Ask a question or enter a city or topic" />
              </div>
              <div className={styles.selectField}>
                <label htmlFor="guide-topic">Topic</label>
                <select id="guide-topic" name="topic" defaultValue={listing.topic ?? ''}>
                  <option value="">All topics</option>
                  {GUIDE_TOPICS.map((topic) => <option key={topic.id} value={topic.id}>{topic.label}</option>)}
                </select>
              </div>
              {listing.topic === 'health' && (
                <div className={styles.selectField}>
                  <label htmlFor="guide-health-focus">Health focus <span>(optional)</span></label>
                  <select id="guide-health-focus" name="focus" defaultValue={listing.focus ?? ''}>
                    <option value="">All health guides</option>
                    {GUIDE_HEALTH_FOCUSES.map((focus) => <option key={focus.id} value={focus.id}>{focus.label}</option>)}
                  </select>
                </div>
              )}
              <div className={styles.formActions}>
                <button type="submit">{referenceMode ? 'Search references' : 'Search guides'}</button>
                {(listing.q || listing.topic) && <Link href={`${browseHref}#guide-search`} className={styles.resetLink}>Reset filters</Link>}
              </div>
            </form>
            {!referenceMode && <p className={styles.searchScope}>Search English guides, destinations and practical travel pages.</p>}
            <nav className={styles.collections} aria-label="Browse article collections">
              <Link href="/blog" aria-current={isUnfiltered ? 'page' : undefined}>All guides</Link>
              <Link href={guideListingHref({ collection: 'references' })} aria-current={referenceMode ? 'page' : undefined}>Travel references</Link>
            </nav>
          </div>
          {isUnfiltered && <EditorialPhoto className={styles.guidePhoto} src="/images/home/galata-tower.jpg"
            alt="Galata Tower and rooftops in Istanbul" caption="Galata, Istanbul"
            sizes="(max-width: 760px) calc(100vw - 48px), 44vw" priority />}
        </section>

        <section className={styles.topics} aria-labelledby="topics-title">
          <div className={styles.sectionHeading}>
            <h2 id="topics-title">What brings you here?</h2>
            {activeTopic && <Link href={guideListingHref({ collection, q: listing.q })} className={styles.textLink}>Browse all topics</Link>}
          </div>
          <nav className={styles.topicGrid} aria-label="Guide topics">
            {GUIDE_TOPICS.map((topic) => (
              <Link key={topic.id} href={guideListingHref({ collection, q: listing.q, topic: topic.id })}
                className={`${styles.topicCard} ${listing.topic === topic.id ? styles.topicActive : ''}`}
                aria-current={listing.topic === topic.id ? 'page' : undefined}>
                {isUnfiltered && <div className={styles.topicPhoto} aria-hidden="true">
                  <EditorialPhoto className={photoStyles.cover} src={TOPIC_VISUALS[topic.id]}
                    alt="" sizes="(max-width: 620px) 40vw, 110px" />
                </div>}
                <span className={styles.topicCopy}>
                  <span className={styles.topicLabel}>{topic.label}</span>
                  <span className={styles.topicDescription}>{topic.description}</span>
                </span>
              </Link>
            ))}
          </nav>
        </section>

        {isUnfiltered && listing.page === 1 && (
          <aside className={styles.quickQuestions} aria-label="A few useful starting points">
            <p>A few useful starting points</p>
            <div>
              <Link href="/blog/istanbul-museum-pass-or-single-tickets">Which Istanbul museum tickets will I need?</Link>
              <Link href="/blog/where-to-stay-for-ephesus">Where should I stay for Ephesus?</Link>
              <Link href="/blog/gaziantep-food-weekend-planning">How do I plan a food weekend in Gaziantep?</Link>
            </div>
          </aside>
        )}

        <section id="guide-results" className={styles.results} aria-labelledby="results-title">
          <div className={styles.resultsHeading}>
            <div>
              <h2 id="results-title">{activeFocus?.label ?? activeTopic?.label ?? (listing.q ? 'Results for your visit' : referenceMode ? 'Browse the references' : 'Explore the guides')}</h2>
              <p className={styles.resultCount} role="status">
                {listing.total === 0 ? 'No results found' : `${listing.start}–${listing.end} of ${listing.total} ${resultNoun}${listing.total === 1 ? '' : 's'}`}
                {listing.q && <> for <strong>“{listing.q}”</strong></>}
              </p>
            </div>
            <span className={styles.sortNote}>{listing.q ? 'Most relevant first' : 'Newest published first'}</span>
          </div>
          {listing.entries.length ? (
            <div className={styles.cardGrid}>
              {listing.entries.map((entry, index) => <GuideCard key={entry.href} entry={entry} featured={isUnfiltered && index === 0} />)}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <h3>Let’s find another way in.</h3>
              <p>We couldn’t find a close match to your search. Try the place and subject that matter most, choose another topic, or remove a filter.</p>
              <Link href={`${browseHref}#guide-search`} className={styles.primaryLink}>{referenceMode ? 'See all references' : 'See all guides'}</Link>
              <a href="mailto:itineraryofturkiye@gmail.com?subject=Guide%20topic%20suggestion" className={styles.suggestTopic}>Suggest a guide topic by email</a>
            </div>
          )}
          {listing.pageCount > 1 && (
            <nav aria-label="Guide pages" className={styles.pagination}>
              {listing.page > 1 && <Link href={pageHref(listing.page - 1)} className={styles.pageDirection}>Previous</Link>}
              <div className={styles.pageNumbers}>
                {pageNumbers.map((page, index) => (
                  <span key={page} className={styles.pageNumberGroup}>
                    {index > 0 && page - pageNumbers[index - 1] > 1 && <span className={styles.ellipsis} aria-hidden="true">…</span>}
                    <Link href={pageHref(page)} aria-label={`Page ${page}`} aria-current={page === listing.page ? 'page' : undefined}
                      className={page === listing.page ? styles.currentPage : styles.pageNumber}>{page}</Link>
                  </span>
                ))}
              </div>
              {listing.page < listing.pageCount && <Link href={pageHref(listing.page + 1)} className={styles.pageDirection}>Next</Link>}
            </nav>
          )}
        </section>

        <section className={styles.helpPanel} aria-labelledby="planning-help-title">
          <div>
            <p className={styles.eyebrow}>From reading to a plan</p>
            <h2 id="planning-help-title">Make room for your kind of Türkiye.</h2>
            <p>Tell us why you’re coming and what matters to you. We’ll explain how our planning service can help, including the service fee.</p>
          </div>
          <Link href="/contact" className={styles.primaryLink}>Tell us about your visit</Link>
        </section>
        <div className={styles.footer}>
          <div className={styles.languages}>
            <span>Guides in other languages</span>
            <BlogLanguageLinks locale="en" />
          </div>
        </div>
      </div>
    </main>
    <SiteFooter />
    </>
  );
}
