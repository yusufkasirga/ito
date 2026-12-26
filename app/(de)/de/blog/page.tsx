import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { getBlogEntries } from '@/app/(en)/blog/blogCatalog';
import { articleIllustration } from '@/app/(en)/blog/articlePresentation';
import BlogLanguageLinks from '@/app/(en)/blog/BlogLanguageLinks';
import { contentIndexMetadata } from '@/app/(en)/blog/contentPresentation';
import SiteHeader from '@/app/(en)/components/SiteHeader';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import styles from '@/app/(en)/blog/GuideIndex.module.css';

type GermanGuideParams = { q?: string | string[]; category?: string | string[]; p?: string | string[] };
type GermanGuideProps = { searchParams: Promise<GermanGuideParams> };
const articles = getBlogEntries('de');
const pageSize = 18;
const commonWords = new Set([
  'aber als am an auf bei bin bis braucht das dem den der des die doch du',
  'ein eine einem einen einer es für gibt habe hat haben ich im in ist ihr',
  'kann können mit muss nach noch nur oder ohne sich sie sind und uns vom von vor',
  'war was welche welcher welches wem wen wenn wer wie wo zum zur',
].join(' ').split(' ').map(normalize));

function normalize(value: string) {
  return value.toLocaleLowerCase('de')
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .replaceAll('ß', 'ss')
    .replace(/\bmietwagen\b/g, 'auto')
    .replace(/\b(?:gesundheitsreisen?|medizinreisen?|medizintourismus)\b/g, 'medizinreise');
}

function first(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function listingPage(value: GermanGuideParams['p'], pageCount: number) {
  const requested = Number(first(value) ?? '1');
  return Number.isSafeInteger(requested) && requested > 0 ? Math.min(requested, pageCount) : 1;
}

function listingHref(query: string, category: string, page: number) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (category) params.set('category', category);
  if (page > 1) params.set('p', String(page));
  return `/de/blog${params.size ? `?${params}` : ''}`;
}

export async function generateMetadata({ searchParams }: GermanGuideProps): Promise<Metadata> {
  const params = await searchParams;
  const metadata = contentIndexMetadata('de');
  const filtered = Boolean(first(params.q)?.trim() || first(params.category)?.trim());
  const page = filtered ? 1 : listingPage(params.p, Math.max(1, Math.ceil(articles.length / pageSize)));
  if (!filtered && page === 1) return metadata;

  const canonical = `${SITE_URL}${listingHref('', '', page)}`;
  return {
    ...metadata,
    alternates: { canonical },
    openGraph: { ...metadata.openGraph, url: canonical },
    ...(filtered ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function BlogPage({ searchParams }: GermanGuideProps) {
  const params = await searchParams;
  const categories = [...new Set(articles.map((article) => article.category))].sort((a, b) => a.localeCompare(b, 'de'));
  const requestedCategory = first(params.category) ?? '';
  const category = categories.includes(requestedCategory) ? requestedCategory : '';
  const query = (first(params.q) ?? '').trim().slice(0, 160);
  const tokens = [...new Set(normalize(query).match(/[a-z0-9]+/g) ?? [])].filter((word) => word.length > 1 && !commonWords.has(word));
  const candidates = category ? articles.filter((article) => article.category === category) : articles;
  const results = query ? candidates.map((article) => {
    const title = normalize(article.title);
    const summary = normalize(article.excerpt);
    let hits = 0;
    let score = 0;
    for (const word of tokens) {
      if (title.includes(word)) { hits++; score += 3; }
      else if (summary.includes(word)) { hits++; score++; }
    }
    return { article, hits, score };
  }).filter(({ hits }) => hits >= Math.max(1, Math.ceil(tokens.length * 0.6)))
    .sort((a, b) => b.score - a.score || b.article.dateISO.localeCompare(a.article.dateISO))
    .map(({ article }) => article) : candidates;

  const pageCount = Math.max(1, Math.ceil(results.length / pageSize));
  const page = listingPage(params.p, pageCount);
  const from = (page - 1) * pageSize;
  const visible = results.slice(from, from + pageSize);
  const resultHref = (target: number) => `${listingHref(query, category, target)}#guide-results`;
  const showCover = !query && !category;

  return (
    <div className={`${styles.page} ${styles.filtered}`} lang="de">
      <SiteHeader locale="de" />
      <main className={styles.wrap}>
        <section className={`${styles.intro} ${showCover ? styles.introWithPhoto : ''}`} aria-labelledby="guides-title">
          <div className={styles.introCopy}>
            <p className={styles.eyebrow}>Itinerary of Türkiye</p>
            <h1 id="guides-title">Reiseratgeber für die Türkei</h1>
            <p className={styles.lede}>Finden Sie deutschsprachige Artikel zu Reisezielen, praktischer Vorbereitung und Gesundheitsreisen.</p>
            <form id="guide-search" className={styles.searchForm} action="/de/blog" method="get" role="search" aria-label="Deutschsprachige Ratgeber durchsuchen">
              <div className={styles.searchField}>
                <label htmlFor="de-guide-query">Suchbegriff</label>
                <input id="de-guide-query" type="search" name="q" placeholder="Stadt oder Thema" maxLength={160} defaultValue={query} />
              </div>
              <div className={styles.selectField}>
                <label htmlFor="de-guide-category">Kategorie</label>
                <select id="de-guide-category" name="category" defaultValue={category}>
                  <option value="">Alle Kategorien</option>
                  {categories.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              </div>
              <div className={styles.formActions}>
                <button type="submit">Ratgeber suchen</button>
                {(query || category) && <Link href="/de/blog#guide-search" className={styles.resetLink}>Zurücksetzen</Link>}
              </div>
            </form>
          </div>
          {showCover && <EditorialPhoto className={styles.guidePhoto} src="/images/home/galata-tower.jpg"
            alt="Galataturm und die Dächer Istanbuls" caption="Galata, Istanbul"
            sizes="(max-width: 760px) calc(100vw - 48px), 44vw" priority />}
        </section>
        <section id="guide-results" className={styles.results} aria-labelledby="results-title">
          <div className={styles.resultsHeading}>
            <div>
              <h2 id="results-title">{query ? 'Suchergebnisse' : 'Alle Ratgeber'}</h2>
              <p className={styles.resultCount} role="status">
                {results.length ? `${from + 1}–${from + visible.length} von ${results.length} ${results.length === 1 ? 'Ratgeber' : 'Ratgebern'}` : 'Keine Ratgeber gefunden'}
                {query && <> für <strong>„{query}“</strong></>}
              </p>
            </div>
          </div>
          {visible.length > 0 ? (
            <div className={styles.cardGrid}>
              {visible.map((article) => {
                const visual = articleIllustration({ ...article, heroPrimary: article.primaryImage, heroFallback: article.cover });
                return (
                  <article key={article.slug} className={styles.card}>
                    <Link className={styles.cardLink} href={`/de/blog/${article.slug}`} prefetch={false}>
                      <div className={styles.cardImage}>
                        <EditorialPhoto className={photoStyles.cover} src={visual.src} alt="" position={visual.position}
                          sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 33vw" />
                      </div>
                      <div className={styles.cardBody}>
                        <h3>{article.title}</h3>
                        <p className={styles.excerpt}>{article.excerpt}</p>
                        <p className={styles.cardMeta}>{article.category}</p>
                        <span className={styles.readGuide}>Ratgeber lesen</span>
                      </div>
                    </Link>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <h3>Versuchen Sie einen kürzeren Suchbegriff.</h3>
              <p>Ein Ortsname oder ein Thema kann helfen. Weitere Reiseinformationen finden Sie in der englischen Ausgabe.</p>
              <Link className={styles.primaryLink} href="/blog">Zur englischen Ausgabe</Link>
            </div>
          )}
          {pageCount > 1 && (
            <nav className={styles.pagination} aria-label="Ratgeberseiten">
              {page > 1 && <Link className={styles.pageDirection} href={resultHref(page - 1)}>Zurück</Link>}
              <span>Seite {page} von {pageCount}</span>
              {page < pageCount && <Link className={styles.pageDirection} href={resultHref(page + 1)}>Weiter</Link>}
            </nav>
          )}
        </section>
        <footer className={styles.footer}>
          <Link href="/de" className={styles.footerBrand}>Itinerary of Türkiye</Link>
          <BlogLanguageLinks locale="de" />
        </footer>
      </main>
    </div>
  );
}
