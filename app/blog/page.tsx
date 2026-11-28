import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import {
  GUIDE_HEALTH_FOCUSES,
  GUIDE_TOPICS,
  getGuideListing,
  getGuideTopic,
  guideListingHref,
  type GuideSearchParams,
  type GuideTopicId,
} from '@/lib/guide-topics';
import SiteHeader from '../components/SiteHeader';
import CityImage from '../components/CityImage';
import { blogEntries, getBlogIndexAlternates, type BlogEntry } from './blogCatalog';
import BlogLanguageLinks from './BlogLanguageLinks';
import styles from './GuideIndex.module.css';

export const metadata: Metadata = {
  title: 'Türkiye Guides — Itinerary of Türkiye',
  description: 'Find guides for health journeys, private trips and longer stays in Türkiye. Browse destinations, experiences, travel planning, seasons and business visits.',
  alternates: getBlogIndexAlternates(),
  openGraph: {
    title: 'Türkiye Guides — Itinerary of Türkiye',
    description: 'Find the answer for your visit: health journeys, places to go and practical planning in Türkiye.',
    url: `${SITE_URL}/blog`,
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'de_DE',
  },
};

const TOPIC_VISUALS: Record<GuideTopicId, { src: string; alt: string }> = {
  health: { src: '/images/dest/istanbul.jpg', alt: 'Istanbul, used as an illustration for the health journeys collection' },
  destinations: { src: '/images/dest/cappadocia.jpg', alt: 'Cappadocia, used as an illustration for the destinations collection' },
  experiences: { src: '/images/home/turkish-breakfast.jpg', alt: 'Turkish breakfast, used as an illustration for the experiences collection' },
  planning: { src: '/images/hero-tram-1000x1250.jpg', alt: 'An Istanbul tram, used as an illustration for the travel planning collection' },
  seasons: { src: '/images/dest/antalya.jpg', alt: 'Antalya, used as an illustration for the seasons collection' },
  business: { src: '/images/home/galata-tower.jpg', alt: 'Istanbul, used as an illustration for the business and living collection' },
};

// Only cities with an existing local photograph are used as image fallbacks.
const DESTINATION_PHOTOS = [
  'cappadocia', 'istanbul', 'antalya', 'gaziantep', 'sanliurfa', 'canakkale',
  'pamukkale', 'safranbolu', 'marmaris', 'bozcaada', 'kusadasi', 'trabzon',
  'ephesus', 'fethiye', 'alanya', 'bergama', 'ayvalik', 'bodrum', 'ankara',
  'mardin', 'edirne', 'dalyan', 'sirince', 'olympos', 'amasya', 'datca',
  'konya', 'bursa', 'izmir', 'rize', 'side', 'kas', 'van',
];

function guideVisual(entry: BlogEntry) {
  if (entry.cover) return { src: entry.cover, alt: entry.title };
  const city = DESTINATION_PHOTOS.find((destination) => entry.slug.split('-').includes(destination));
  if (city) {
    const label = city === 'ephesus' ? 'Ephesus' : city.charAt(0).toUpperCase() + city.slice(1);
    return { src: `/images/dest/${city}.jpg`, alt: `${label}, used as an illustration for this guide` };
  }
  return TOPIC_VISUALS[getGuideTopic(entry).id];
}

function publishedDate(dateISO: string) {
  const date = new Date(dateISO.length === 10 ? `${dateISO}T12:00:00Z` : dateISO);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
}

function GuideCard({ entry }: { entry: BlogEntry }) {
  const topic = getGuideTopic(entry);
  const visual = guideVisual(entry);
  const date = publishedDate(entry.dateISO);
  return (
    <article className={styles.card}>
      <Link href={`/blog/${entry.slug}`} prefetch={false} className={styles.cardLink}>
        <div className={styles.cardImage}>
          <CityImage slug={entry.slug} accent={entry.accent} primary={visual.src} alt={visual.alt}
            sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 33vw" />
          <span className={styles.cardTopic}>{topic.label}</span>
        </div>
        <div className={styles.cardBody}>
          <h3>{entry.title}</h3>
          <p className={styles.excerpt}>{entry.excerpt}</p>
          <div className={styles.cardMeta}>
            {date && <span>Published <time dateTime={entry.dateISO}>{date}</time></span>}
            {entry.readTime && <span>{entry.readTime}</span>}
          </div>
          <span className={styles.readGuide}>Read guide</span>
        </div>
      </Link>
    </article>
  );
}

export default async function BlogIndex({ searchParams }: { searchParams: Promise<GuideSearchParams> }) {
  const listing = getGuideListing(blogEntries, await searchParams);
  const activeTopic = GUIDE_TOPICS.find((topic) => topic.id === listing.topic);
  const activeFocus = GUIDE_HEALTH_FOCUSES.find((focus) => focus.id === listing.focus);
  const isUnfiltered = !listing.q && !listing.topic;
  const pageNumbers = [...new Set([1, listing.page - 1, listing.page, listing.page + 1, listing.pageCount])]
    .filter((page) => page > 0 && page <= listing.pageCount).sort((a, b) => a - b);
  const pageHref = (page: number) => `${guideListingHref({ ...listing, page })}#guide-results`;

  return (
    <main className={`${styles.page} ${!isUnfiltered ? styles.filtered : ''}`}>
      <SiteHeader />
      <div className={styles.wrap}>
        <section className={styles.intro} aria-labelledby="guides-title">
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>The Türkiye guide collection</p>
            <h1 id="guides-title">{isUnfiltered ? <>Find the answer<br />for your <em>visit.</em></> : activeTopic?.label ?? 'Search the guides'}</h1>
            <p className={styles.lede}>{isUnfiltered
              ? 'A health journey, a private escape or a longer stay. Start with what you need to know, then explore the details that shape your trip.'
              : activeTopic?.description ?? 'Find the places, practical details and planning decisions that matter for your visit.'}</p>
            {isUnfiltered && <a href="#guide-search" className={styles.browseLink}>Search the guides</a>}
          </div>
          {isUnfiltered && <div className={styles.visualStage}>
            <figure className={styles.introImage}>
              <CityImage slug="istanbul" accent="#10243A" primary="/images/dest/istanbul.jpg"
                alt="Istanbul’s skyline at sunset" priority sizes="(max-width: 760px) 85vw, 40vw" />
              <figcaption>Istanbul, just before dusk.</figcaption>
            </figure>
            <figure className={styles.introDetail}>
              <CityImage slug="cappadocia" accent="#10243A" primary="/images/dest/cappadocia.jpg"
                alt="The landscape of Cappadocia" sizes="(max-width: 760px) 38vw, 16vw" />
              <figcaption>Somewhere different.</figcaption>
            </figure>
            <p className={styles.visualCaption}>A little local perspective.</p>
          </div>}
        </section>

        <section className={styles.topics} aria-labelledby="topics-title">
          <div className={styles.sectionHeading}>
            <h2 id="topics-title">What brings you here?</h2>
            {activeTopic && <Link href="/blog" className={styles.textLink}>Browse all topics</Link>}
          </div>
          <nav className={styles.topicGrid} aria-label="Guide topics">
            {GUIDE_TOPICS.map((topic) => (
              <Link key={topic.id} href={guideListingHref({ topic: topic.id })}
                className={`${styles.topicCard} ${listing.topic === topic.id ? styles.topicActive : ''}`}
                aria-current={listing.topic === topic.id ? 'page' : undefined}>
                {isUnfiltered && <span className={styles.topicPhoto} aria-hidden="true">
                  <CityImage slug={`topic-${topic.id}`} accent="#10243A" primary={TOPIC_VISUALS[topic.id].src}
                    alt="" sizes="(max-width: 620px) 40vw, 110px" />
                </span>}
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

        <section id="guide-search" className={styles.searchSection} aria-labelledby="search-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>Make it relevant</p>
              <h2 id="search-title">Your question. Your next read.</h2>
            </div>
          </div>
          <form method="get" action="/blog" className={styles.searchForm} role="search" aria-label="Search Türkiye guides">
            <div className={styles.searchField}>
              <label htmlFor="guide-query">Search guides</label>
              <input id="guide-query" type="search" name="q" defaultValue={listing.q} maxLength={160}
                placeholder="Try Istanbul, recovery or transport" />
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
              <button type="submit">Apply filters</button>
              {(listing.q || listing.topic) && <Link href="/blog#guide-search" className={styles.resetLink}>Reset filters</Link>}
            </div>
          </form>
          <p className={styles.searchHelp}>Search article titles and summaries. Select Health journeys to explore clinic checks, costs, recovery and patient rights.</p>
        </section>

        <section id="guide-results" className={styles.results} aria-labelledby="results-title">
          <div className={styles.resultsHeading}>
            <div>
              <h2 id="results-title">{activeFocus ? activeFocus.label : activeTopic ? activeTopic.label : 'Explore the guides'}</h2>
              <p className={styles.resultCount} role="status">
                {listing.total === 0 ? 'No guides found' : `${listing.start}–${listing.end} of ${listing.total} ${listing.total === 1 ? 'guide' : 'guides'}`}
                {listing.q && <> for <strong>“{listing.q}”</strong></>}
              </p>
            </div>
            <span className={styles.sortNote}>Newest published first</span>
          </div>
          {listing.entries.length ? (
            <div className={styles.cardGrid}>{listing.entries.map((entry) => <GuideCard key={entry.slug} entry={entry} />)}</div>
          ) : (
            <div className={styles.emptyState}>
              <h3>Let’s widen the search.</h3>
              <p>Try a place name or a shorter phrase, choose another topic, or remove a filter.</p>
              <Link href="/blog#guide-search" className={styles.primaryLink}>See all guides</Link>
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
        <footer className={styles.footer}>
          <Link href="/" className={styles.footerBrand}>Itinerary of Türkiye</Link>
          <div className={styles.languages}>
            <span>Guides in other languages</span>
            <BlogLanguageLinks locale="en" />
          </div>
        </footer>
      </div>
    </main>
  );
}
