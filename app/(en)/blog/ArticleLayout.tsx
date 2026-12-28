import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { healthGuideBlocks, healthGuideDescription, healthGuideFaq, removePaidHealthOffers } from '@/lib/health-guide-copy.mjs';
import { getGuideTopic } from '@/lib/guide-topics';
import JsonLd from '../components/JsonLd';
import AdvisorForm from '../preview/AdvisorForm';
import Shell from '../preview/Shell';
import shell from '../preview/Preview.module.css';
import EditorialPhoto from '../components/EditorialPhoto';
import { blogPath, getBlogLanguages, type BlogEntry, type BlogLocale } from './blogCatalog';
import BlogLanguageLinks from './BlogLanguageLinks';
import { NextRead, OfferBox, StickyOffer } from './ArticleOffer';
import { articleOffer } from './articleOffers';
import { articleCopy } from './articleCopy';
import { articleUI, articleOpening, articleOutline, articleSources, articleIllustration, articlePhotoDescription, type ArticleSource, type ArticleBlock } from './articlePresentation';
import styles from './ArticleLayout.module.css';

export type { ArticleBlock } from './articlePresentation';

const articlePhotoSizes = '(max-width: 640px) calc(100vw - 38px), (max-width: 960px) calc(100vw - 64px), (max-width: 1100px) calc(100vw - 329px), 850px';

export type ArticleView = {
  locale: BlogLocale;
  slug: string;
  title: string;
  category: string;
  accent: string;
  heroPrimary: string;
  heroFallback: string;
  heroAlt?: string;
  heroCaption?: string;
  textOnly?: boolean;
  dateISO: string;
  updatedISO?: string;
  readTime: string;
  author: { name: string; url: string };
  blocks: ArticleBlock[];
  excerpt?: string;
  section?: { name: string; path: string };
  images?: string[];
  places?: string[];
  faq?: { q: string; a: string }[];
  quickAnswer?: string;
  coverAlt?: string;
  coverPosition?: string;
  coverCredit?: { name: string; url: string; sourceUrl: string };
  sources?: ArticleSource[];
  guides?: { slug: string; name: string }[];
  related: BlogEntry[];
  jsonLd: object[];
};

/** Renders `[text](href)` links inside article text; only same-site paths and http(s) URLs become links. */
export function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const href = match[2].replace(/^(https:\/\/itineraryofturkiye\.com)?(\/de)?\/blogs(?=\/|[?#]|$)/, '$1$2/blog');
    const external = /^https?:\/\//i.test(href) && !/^https:\/\/(www\.)?itineraryofturkiye\.com/i.test(href);
    const safe = (href.startsWith('/') && !href.startsWith('//')) || /^https?:\/\//i.test(href);
    if (!safe) return match[1];
    return <a key={index} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{match[1]}</a>;
  });
}

/** Converts the legacy string-block format ("## ", "- ", "| ", "![]()", paragraph) into article blocks. */
export function blocksFromStrings(content: string[]): ArticleBlock[] {
  return content.map((block): ArticleBlock => {
    if (block.startsWith('### ')) return { type: 'h3', text: block.slice(4) };
    if (block.startsWith('## ')) return { type: 'h2', text: block.slice(3) };
    const figure = block.match(/^!\[(.*?)\]\((.*?)\)$/);
    if (figure) return { type: 'figure', alt: figure[1], src: figure[2] };
    if (block.startsWith('| ')) {
      const rows = block.split('\n').map((row) => row.split('|').map((cell) => cell.trim()).filter(Boolean)).filter((row) => !row.every((cell) => /^:?-{2,}:?$/.test(cell)));
      const [head = [], ...body] = rows;
      return { type: 'table', head, rows: body };
    }
    if (block.startsWith('- ')) return { type: 'ul', items: block.split('\n').map((item) => item.replace(/^- /, '')) };
    return { type: 'p', text: block };
  });
}

export default function ArticleLayout({ view }: { view: ArticleView }) {
  const { locale } = view;
  const copy = articleCopy[locale];
  const ui = articleUI[locale];
  const date = (value: string) => {
    const parsed = new Date(value.length === 10 ? `${value}T12:00:00Z` : value);
    return Number.isNaN(parsed.getTime()) ? null : parsed.toLocaleDateString(copy.dateLocale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  };
  const published = date(view.dateISO);
  const updated = view.updatedISO && view.updatedISO !== view.dateISO ? date(view.updatedISO) : null;
  const topic = getGuideTopic({ slug: view.slug, title: view.title, category: view.category });
  const isHealth = topic.id === 'health';
  const blocks = isHealth ? healthGuideBlocks(view.blocks) : view.blocks;
  const quickAnswer = isHealth && view.quickAnswer ? removePaidHealthOffers(view.quickAnswer) : view.quickAnswer;
  const excerpt = isHealth && view.excerpt ? healthGuideDescription(view.excerpt) : view.excerpt;
  const opening = articleOpening(blocks, quickAnswer, excerpt);
  const outline = articleOutline(opening.blocks);
  const headingIds = new Map(outline.map((heading) => [heading.index, heading.id]));
  const faq = isHealth ? healthGuideFaq(view.faq ?? []) : view.faq ?? [];
  const sources = articleSources(view.sources ?? [], [...blocks, { type: 'p', text: opening.answer }], faq);
  const jsonLd = isHealth ? view.jsonLd.flatMap<object>(data => {
    const schema = data as { '@type'?: string; description?: string; abstract?: string };
    if (schema['@type'] === 'FAQPage') {
      return faq.length ? [{ ...data, mainEntity: faq.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) }] : [];
    }
    return [{
      ...data,
      ...(schema.description ? { description: healthGuideDescription(schema.description) } : {}),
      ...(schema.abstract ? { abstract: removePaidHealthOffers(schema.abstract) } : {}),
    }];
  }) : view.jsonLd;
  const guides = view.guides ?? [];
  const category = locale === 'en' ? topic.label : view.category;
  const guideIndex = blogPath(locale);
  const section = view.section ?? { name: ui.guides, path: guideIndex };
  const isBlog = section.path === guideIndex;
  const home = locale === 'en' ? '/' : locale === 'de' || locale === 'ru' ? `/${locale}` : null;
  const form = locale === 'en';
  const visual = view.textOnly ? undefined : articleIllustration(view);
  const coverCredit = view.coverCredit && { label: view.coverCredit.name, href: view.coverCredit.sourceUrl || view.coverCredit.url };
  const coverCaption = view.heroCaption ?? (visual?.place ? `${ui.illustration} · ${visual.place}` : ui.illustration);
  const languageCount = Object.keys(getBlogLanguages(view.slug)).filter((key) => key !== 'x-default').length;
  const correctionHref = `mailto:itineraryofturkiye@gmail.com?subject=${encodeURIComponent(`Guide correction: ${view.title}`)}`;
  const toc = [...outline, ...(faq.length ? [{ id: 'article-faq', text: copy.faq, level: 2 }] : []), ...(sources.length ? [{ id: 'article-sources', text: ui.references, level: 2 }] : [])];
  const tocLinks = <ol>{toc.map((heading) => <li key={heading.id} className={heading.level === 3 ? styles.tocSubsection : undefined}><a href={`#${heading.id}`}>{heading.text}</a></li>)}</ol>;
  const paragraphIndexes = opening.blocks.flatMap((block, index) => block.type === 'p' ? [index] : []);
  const imageAfter = new Map<number, string>();
  (view.images ?? []).forEach((image, index, images) => {
    const position = paragraphIndexes[Math.min(paragraphIndexes.length - 1, Math.floor(((index + 1) / (images.length + 1)) * paragraphIndexes.length))];
    if (position !== undefined && !imageAfter.has(position)) imageAfter.set(position, image);
  });

  const offer = articleOffer(view.slug, locale);
  const sections = opening.blocks.flatMap((block, index) => block.type === 'h2' ? [index] : []);

  const body = opening.blocks.flatMap((block, index): ReactNode[] => {
    const section = sections.indexOf(index) + 1;
    const lead = offer && section ? [
      ...(offer.beforeSection === section ? [<OfferBox key="offer" offer={offer} locale={locale} />] : []),
      ...(offer.next.beforeSection === section ? [<NextRead key="next-read" offer={offer} locale={locale} />] : []),
    ] : [];
    let node: ReactNode;
    if (block.type === 'h2') node = <h2 id={headingIds.get(index)} key={index}>{inline(block.text)}</h2>;
    else if (block.type === 'h3') node = <h3 id={headingIds.get(index)} key={index}>{inline(block.text)}</h3>;
    else if (block.type === 'ul') node = <ul key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{inline(item)}</li>)}</ul>;
    else if (block.type === 'ol') node = <ol key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{inline(item)}</li>)}</ol>;
    else if (block.type === 'table') node = <div key={index} className={styles.tableWrap} tabIndex={0} role="region" aria-label={view.title}><table><thead><tr>{block.head.map((cell, cellIndex) => <th scope="col" key={cellIndex}>{inline(cell)}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
    else if (block.type === 'figure') node = <figure key={index} className={styles.inlineFigure}>
      {/* Dynamic editorial images retain their original URLs and intrinsic dimensions. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
      {(block.alt || block.credit) && <figcaption>{block.alt}{block.credit && <a href={block.credit.href}>{block.credit.label}</a>}</figcaption>}
    </figure>;
    else node = <p key={index}>{inline(block.text)}</p>;
    const image = imageAfter.get(index);
    if (!image) return [...lead, node];
    const photo = articlePhotoDescription(image);
    return [...lead, node, <EditorialPhoto
      key={`illustration-${index}`} src={image} alt={photo.alt} position={photo.position}
      caption={photo.place ? `${ui.illustration} · ${photo.place}` : ui.illustration}
      sizes={articlePhotoSizes} className={styles.bodyPhoto}
    />];
  });

  const shown = new Set<string>();
  const chapters = outline.filter((heading) => heading.level === 2).slice(0, 5);
  const dir = /^(ar|fa|he|ur)\b/.test(locale) ? 'rtl' : undefined;

  // The menu is filed under the route code (zh-cn), the guides under the language tag (zh-CN).
  return <Shell live locale={locale.toLowerCase()}>
    <JsonLd data={jsonLd} />
    <div id="article-main" className={styles.story} lang={locale} dir={dir}>
      <header className={styles.open} data-offer-quiet>
        {visual && <Image src={visual.src} alt={view.heroAlt ?? visual.alt} fill priority sizes="100vw" style={visual.position ? { objectPosition: visual.position } : undefined} />}
        <div className={styles.openShade} />
        <div className={`${styles.wrap} ${styles.openInner}`}>
          <div>
            <nav className={styles.crumbs} aria-label={ui.readingGuide}><ol>
              {home && <li><Link href={home}>{ui.home}</Link></li>}
              <li><Link href={section.path}>{isBlog ? ui.guides : section.name}</Link></li>
              {isBlog && locale === 'en' && <li><Link href={`/blog?topic=${topic.id}`}>{category}</Link></li>}
              <li aria-current="page">{view.title}</li>
            </ol></nav>
            <p className={styles.category}>{category}</p>
            <h1>{view.title}</h1>
          </div>
          <div className={styles.openFoot}>
            <div className={styles.metadata}>
              <span>{copy.by} <a href={view.author.url}>{copy.team}</a></span>
              {published && <span>{copy.published} <time dateTime={view.dateISO}>{published}</time></span>}
              {updated && <span>{copy.updated} <time dateTime={view.updatedISO}>{updated}</time></span>}
              {view.readTime && <span>{view.readTime}</span>}
            </div>
            {languageCount > 1 && <div className={styles.languages}><BlogLanguageLinks locale={locale} slug={view.slug} /></div>}
            {chapters.length > 1 && <nav className={styles.index} aria-label={ui.onThisPage}>
              {chapters.map((heading, index) => <a key={heading.id} href={`#${heading.id}`}><b>{String(index + 1).padStart(2, '0')}</b>{heading.text}</a>)}
            </nav>}
            {visual && <p className={styles.openCredit}>{coverCaption}{coverCredit && <> · <a href={coverCredit.href}>{coverCredit.label}</a></>}</p>}
          </div>
        </div>
      </header>

      {opening.answer && <section className={styles.brief} aria-labelledby="article-answer-title">
        <div className={`${styles.wrap} ${styles.briefGrid}`}>
          <h2 id="article-answer-title">{opening.provided ? ui.quickAnswer : ui.inBrief}</h2>
          <div data-reveal>
            <p className={styles.briefLead}>{inline(opening.answer)}</p>
            {isHealth && <p className={styles.healthScope}>{ui.healthScope}</p>}
            {isHealth && form && <Link className={styles.offerLink} href="/clinic-quote-check">Already have a clinic&apos;s offer? We read it for free <span aria-hidden="true">→</span></Link>}
          </div>
        </div>
      </section>}

      <div className={`${styles.wrap} ${styles.readingGrid} ${opening.answer ? '' : styles.readingSolo}`}>
        <article className={styles.article}>
          {!opening.answer && isHealth && <p className={styles.healthScope}>{ui.healthScope}</p>}
          {toc.length > 0 && <details className={`${styles.toc} ${form ? styles.tocAlways : ''}`}><summary>{ui.onThisPage}</summary><nav aria-label={ui.onThisPage}>{tocLinks}</nav></details>}
          <div className={styles.prose}>{body}</div>
          {guides.length > 0 && <nav className={styles.placeLinks} aria-label={copy.guides}><h2>{copy.guides}</h2><div>{guides.map((guide) => <Link key={guide.slug} href={`/destinations/${guide.slug}`}>{guide.name}<span aria-hidden="true">↗</span></Link>)}</div></nav>}
        </article>
        <aside className={styles.sidebar}>
          {form
            ? <div className={shell.sideForm} id="advisor"><AdvisorForm compact title={offer?.form?.title ?? (isHealth ? 'Planning treatment in Türkiye?' : 'Planning this trip?')} sub={offer?.form?.sub} noteLabel={offer?.form?.note} noteRows={offer?.form && 3} noteMax={offer?.form && 3500} context={`Guide: ${view.title}`} page={`${section.path}/${view.slug}`} submitLabel={offer?.form?.submit ?? 'Ask an advisor'} /></div>
            : <div className={styles.sidebarInner}>
              {toc.length > 0 && <nav className={styles.desktopToc} aria-label={ui.onThisPage}><p className={styles.eyebrow}>{ui.onThisPage}</p>{tocLinks}</nav>}
              <div className={styles.topicCard}><p>{category}</p><Link href={guideIndex}>{ui.exploreTopic}</Link></div>
            </div>}
        </aside>
      </div>

      {faq.length > 0 && <section className={styles.faq} aria-labelledby="article-faq">
        <div className={`${styles.wrap} ${styles.splitGrid}`}>
          <h2 id="article-faq">{copy.faq}</h2>
          <div>{faq.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{inline(item.a)}</p></details>)}</div>
        </div>
      </section>}

      <section className={styles.foot}>
        {sources.length > 0 && <div className={`${styles.wrap} ${styles.splitGrid} ${styles.sources}`}>
          <div><p className={styles.eyebrow}>{ui.readingGuide}</p><h2 id="article-sources">{ui.references}</h2><p className={styles.sourceIntro}>{ui.sourceIntro}</p></div>
          <ol>{sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title}</a>{source.publisher && <span>{source.publisher}</span>}{source.accessedISO && date(source.accessedISO) && <small>{ui.accessed} <time dateTime={source.accessedISO}>{date(source.accessedISO)}</time></small>}</li>)}</ol>
        </div>}
        <div className={`${styles.wrap} ${styles.editorial}`} aria-labelledby="article-editorial-title" role="group"><div><h2 id="article-editorial-title">{ui.editorial}</h2><p>{copy.by} <a href={view.author.url}>{copy.team}</a></p><Link href="/editorial-policy">{copy.policy}</Link></div><div><h3>{ui.correction}</h3><p>{ui.correctionText}</p><a href={correctionHref}>{ui.report}</a></div></div>
      </section>

      {view.related.length > 0 && <section className={styles.related} aria-labelledby="article-related-title">
        <div className={styles.wrap}>
          <div className={styles.relatedHeading}><div><p className={styles.eyebrow}>{copy.moreKicker}</p><h2 id="article-related-title">{ui.related}</h2></div><Link href={guideIndex}>{ui.guides}<span aria-hidden="true">→</span></Link></div>
          <div className={styles.relatedGrid}>{view.related.map((entry, index) => {
            const picture = view.textOnly || entry.textOnly ? undefined : articleIllustration({ slug: entry.slug, title: entry.title, category: entry.category, heroPrimary: entry.primaryImage, heroFallback: entry.cover });
            // A photograph appears once in the row; a repeat becomes a plain card.
            const image = picture && !shown.has(picture.src) ? picture : undefined;
            if (image) shown.add(image.src);
            return <Link key={entry.href ?? entry.slug} href={entry.href ?? blogPath(locale, entry.slug)} className={styles.relatedCard} prefetch={false}>
              {image && <Image src={image.src} alt="" fill sizes="(max-width: 760px) 80vw, 400px" style={image.position ? { objectPosition: image.position } : undefined} />}
              {!image && <b aria-hidden="true">{String(index + 1).padStart(2, '0')}</b>}
              <div><span>{String(index + 1).padStart(2, '0')} · {locale === 'en' ? getGuideTopic(entry).label : entry.category}</span><h3>{entry.title}</h3><em>{ui.readGuide}<i aria-hidden="true">→</i></em></div>
            </Link>;
          })}</div>
        </div>
      </section>}
      {locale !== 'en' && <footer className={styles.footer}>
        <div className={styles.wrap}>
          <Link href={home ?? guideIndex}><span lang="en">Itinerary of Türkiye</span>{!home && <> · {ui.guides}</>}</Link>
          <nav aria-label={ui.readingGuide}>
            {home && <Link href={guideIndex}>{ui.guides}</Link>}
            <Link href="/editorial-policy" hrefLang="en">{copy.policy}</Link>
            {isHealth ? <Link href="/services/medical-tourism" hrefLang="en" lang="en">Health travel guides</Link> : <Link href="/contact" hrefLang="en">{ui.contact}</Link>}
          </nav>
        </div>
      </footer>}
      {offer && <StickyOffer offer={offer} locale={locale} />}
    </div>
  </Shell>;
}

/** Curated links first; otherwise shared intent and specific topic terms beat recency. */
export function relatedEntries(entries: BlogEntry[], slug: string, category: string, curated: string[] = []): BlogEntry[] {
  const others = entries.filter((entry) => entry.slug !== slug);
  const selected = new Set<string>();
  const picked = curated.flatMap((wanted) => {
    const entry = others.find((candidate) => candidate.slug === wanted);
    if (!entry || selected.has(entry.slug)) return [];
    selected.add(entry.slug);
    return [entry];
  });
  const current = entries.find((entry) => entry.slug === slug) ?? { slug, title: slug.replace(/-/g, ' '), category };
  const topic = getGuideTopic(current).id;
  const stop = new Set(['turkey', 'turkiye', 'guide', 'planning', 'travel', '2026', '2027', 'the', 'and', 'for', 'with', 'your', 'how', '2025']);
  const terms = new Set(`${current.slug} ${current.title}`.toLowerCase().split(/[^\p{Letter}\p{Number}]+/u).filter((word) => word.length > 2 && !stop.has(word)));
  const rest = others.filter((entry) => !selected.has(entry.slug)).map((entry, order) => {
    const words = new Set(`${entry.slug} ${entry.title}`.toLowerCase().split(/[^\p{Letter}\p{Number}]+/u));
    const overlap = [...terms].filter((term) => words.has(term)).length;
    return { entry, order, score: (getGuideTopic(entry).id === topic ? 6 : 0) + overlap * 2 + Number(entry.category === category) };
  }).filter((candidate) => candidate.score > 0).sort((a, b) => b.score - a.score || a.order - b.order).map(({ entry }) => entry);
  return [...picked, ...rest].slice(0, 3);
}
