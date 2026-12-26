import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Shell from '@/app/(en)/preview/Shell';
import AdvisorForm from '@/app/(en)/preview/AdvisorForm';
import styles from '@/app/(en)/preview/Preview.module.css';
import { SITE_URL } from '@/lib/config';
import { formatChecked, getListEntries, getListEntry, listCategories, statusLabel, tierLabel, tierMeaning } from '@/lib/ito-list';
import local from '../List.module.css';

const guides: Record<string, { label: string; href: string }[]> = {
  hair: [
    { label: 'How to choose a hair transplant clinic in Istanbul', href: '/blog/how-to-choose-hair-transplant-clinic-istanbul' },
    { label: 'Hair transplant costs in Türkiye', href: '/blog/hair-transplant-turkey-cost-guide-2026' },
    { label: 'Akon and Wayne Rooney on their hair transplants, in their own words', href: '/blog/akon-rooney-hair-transplant-own-words' },
  ],
  dental: [
    { label: 'How we work', href: '/how-we-work' },
    { label: 'Our editorial policy', href: '/editorial-policy' },
  ],
  hotel: [
    { label: 'Where to stay in Istanbul', href: '/blog/where-to-stay-in-istanbul' },
    { label: 'Istanbul airports and transfers', href: '/blog/istanbul-airport-transfer' },
  ],
  restaurant: [
    { label: 'Istanbul, what to see and how we plan it', href: '/destinations/istanbul' },
    { label: 'Where to stay in Istanbul', href: '/blog/where-to-stay-in-istanbul' },
  ],
  transfer: [
    { label: 'Istanbul airports and transfers', href: '/blog/istanbul-airport-transfer' },
    { label: 'How we work', href: '/how-we-work' },
  ],
};

export function generateStaticParams() {
  return getListEntries().map((entry) => ({ id: entry.id }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const entry = getListEntry(id);
  if (!entry) return {};
  const url = `${SITE_URL}/the-ito-list/${entry.id}`;
  const title = `${entry.name}, ${entry.district}: what the public record shows`;
  return {
    title,
    description: entry.summary,
    alternates: { canonical: url },
    openGraph: { title, description: entry.summary, url, type: 'article', images: [DEFAULT_SHARE_IMAGE] },
  };
}

export default async function ItoListProfile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const entry = getListEntry(id);
  if (!entry) notFound();
  const category = listCategories.find((item) => item.id === entry.category)!;
  const peers = getListEntries().filter((item) => item.category === entry.category && item.id !== entry.id).slice(0, 4);
  const others = getListEntries().filter((item) => item.category !== entry.category && item.city === entry.city && !listCategories.find((c) => c.id === item.category)!.clinical).slice(0, 4);
  const url = `${SITE_URL}/the-ito-list/${entry.id}`;
  const checked = formatChecked(entry.checkedISO);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: `${entry.name}: what the public record shows`,
    url,
    description: entry.summary,
    dateModified: entry.checkedISO,
    author: { '@type': 'Organization', name: 'ITO Editorial Team', url: SITE_URL },
    about: { '@type': 'Organization', name: entry.name, address: { '@type': 'PostalAddress', addressLocality: entry.city, addressCountry: 'TR' }, ...(entry.officialUrl ? { url: entry.officialUrl } : {}) },
    breadcrumb: { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'ITO', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'The ITO List', item: `${SITE_URL}/the-ito-list` },
      { '@type': 'ListItem', position: 3, name: entry.name, item: url },
    ] },
  };

  return (
    <Shell live>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className={styles.profileTop}>
        <div className={styles.wrap}>
          <p className={styles.crumbsDark}><Link href="/">ITO</Link> / <Link href="/the-ito-list">The ITO List</Link> / <Link href={`/the-ito-list#${category.id}`}>{category.label}</Link></p>
          <p className={styles.markInline}><span className={entry.tier === 'list' ? local.tierList : local.tierReviewed}>{tierLabel[entry.tier]}</span>{category.clinical && <span>A guide prepared from public information</span>}</p>
          <h1>{entry.name}</h1>
          <p className={styles.profileMeta}>{entry.kind} · {entry.district}, {entry.city}</p>
          <p className={styles.profileLede} style={{ maxWidth: '62ch' }}>{entry.summary}</p>
          <dl className={styles.stats}>
            <div><dt>Status</dt><dd>{tierLabel[entry.tier]}</dd></div>
            <div><dt>Last checked</dt><dd>{checked}</dd></div>
            <div><dt>Paid by this {category.singular}</dt><dd>Nothing</dd></div>
          </dl>
          <p style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <a className={styles.button} href="#advisor">Ask an advisor about {entry.name}<span aria-hidden="true">→</span></a>
            <Link className={`${styles.button} ${styles.buttonGhost}`} href={`/the-ito-list#${category.id}`}>See others side by side</Link>
          </p>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={`${styles.wrap} ${styles.profileBody}`}>
          <div>
            <div className={styles.evidence}>
              <div className={entry.tier === 'list' ? styles.evidenceGood : styles.evidenceOpen}><p className={styles.label}>What “{tierLabel[entry.tier]}” means</p><p>{tierMeaning[entry.tier]}</p></div>
              <div className={styles.evidenceOpen}><p className={styles.label}>{category.clinical ? 'Clarify before you pay' : 'Before you book'}</p><p>{entry.ask[0]}</p></div>
            </div>

            <h2 className={styles.profileH2}>What an independent source says</h2>
            {entry.independent.length ? (
              <ul className={local.plain}>
                {entry.independent.map((item) => <li key={item.text}>{item.text} {item.source.url && <a href={item.source.url} target="_blank" rel="noopener noreferrer nofollow">{item.source.label} ↗</a>}</li>)}
              </ul>
            ) : <p className={styles.profileNote}>We have not found this {category.singular} in an independent registry or selection yet. Everything below is its own statement.</p>}

            <h2 className={styles.profileH2}>What the {category.singular} says about itself</h2>
            {entry.own.length ? (
              <>
                <ul className={local.plain}>{entry.own.map((item) => <li key={item.text}>{item.text}</li>)}</ul>
                <p className={styles.checkSource}>Read on {checked} from {entry.ownSource?.url ? <a href={entry.ownSource.url} target="_blank" rel="noopener noreferrer nofollow">{entry.ownSource.label.toLowerCase()} ↗</a> : 'its own website'}. We have not verified these statements.</p>
              </>
            ) : <p className={styles.profileNote}>We have not read a statement from the {category.singular} itself yet.</p>}

            <h2 className={styles.profileH2}>What we do not know yet</h2>
            <ul className={local.plain}>{entry.unknowns.map((item) => <li key={item}>{item}</li>)}</ul>

            <h2 className={styles.profileH2}>The entry questions</h2>
            <p className={styles.profileNote}>The same questions are asked of every {category.singular}, in the same order. There is no score.</p>
            <ol className={styles.checks}>
              {entry.checks.map((check) => (
                <li key={check.id}>
                  <div className={styles.checkHead}><strong>{check.label}</strong><span className={`${local.status} ${local[check.status]}`}>{statusLabel[check.status]}</span></div>
                  <p className={styles.checkQ}>{check.question}</p>
                  <p>{check.note}</p>
                </li>
              ))}
            </ol>

            <h2 className={styles.profileH2}>{category.clinical ? 'Questions to ask in writing' : 'Good to ask'}</h2>
            <ul className={local.plain}>{entry.ask.map((item) => <li key={item}>{item}</li>)}</ul>

            <h2 className={styles.profileH2}>Reviews, at the source</h2>
            <p className={styles.profileNote}>We do not copy reviews onto this page. Each link opens the platform where they were written, so you can read them in full, with dates and replies.</p>
            {entry.reviews.length ? (
              <ul className={styles.sources}>
                {entry.reviews.map((review) => (
                  <li key={review.url}><div><strong>{review.platform}</strong><span>Opens the {category.singular}’s page on {review.platform}.</span></div><a className={styles.sourceLink} href={review.url} target="_blank" rel="noopener noreferrer nofollow">Open on {review.platform} ↗</a></li>
                ))}
              </ul>
            ) : <p className={styles.profileNote}>We have not confirmed a review page for this {category.singular} yet.</p>}

            <h2 className={styles.profileH2}>Details</h2>
            <dl className={styles.details}>
              {entry.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              <div><dt>Official website</dt><dd>{entry.officialUrl ? <a href={entry.officialUrl} target="_blank" rel="noopener noreferrer nofollow">{entry.officialUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')} ↗</a> : 'Not confirmed yet'}</dd></div>
              <div><dt>Our relationship</dt><dd>None. ITO receives no payment from this {category.singular}.</dd></div>
            </dl>
            <p className={styles.byline}>Researched by the ITO Editorial Team, last checked {checked}. {category.clinical ? 'This page records what public sources show. It is not a recommendation, a ranking, a medical opinion or a guarantee of results.' : 'This page records what public sources show on that date.'} If something here is out of date, <Link href="/contact">tell us</Link> and we will check it.</p>
          </div>

          <aside className={styles.profileAside}>
            <div className={styles.sideForm} id="advisor">
              <AdvisorForm compact title={`Considering ${entry.name}?`} page={`/the-ito-list/${entry.id}`} context={`Profile viewed: ${entry.name} (${entry.kind}, ${entry.district}).`} />
            </div>
          </aside>
        </div>
        <div className={`${styles.wrap} ${styles.related}`}>
          {peers.length > 0 && <div className={styles.asideBox}>
            <h3>Others we have read: {category.label.toLowerCase()}</h3>
            <ul>{peers.map((item) => <li key={item.id}><Link href={`/the-ito-list/${item.id}`} prefetch={false}><b>{item.name}</b><span>{tierLabel[item.tier]} · {item.district}</span></Link></li>)}</ul>
          </div>}
          {others.length > 0 && <div className={styles.asideBox}>
            <h3>Plan around your stay in {entry.city}</h3>
            <ul>{others.map((item) => <li key={item.id}><Link href={`/the-ito-list/${item.id}`} prefetch={false}><b>{item.name}</b><span>{item.kind} · {item.district}</span></Link></li>)}</ul>
          </div>}
          <div className={styles.asideBox}>
            <h3>Read before you decide</h3>
            <ul>{guides[entry.category].map((guide) => <li key={guide.href}><Link href={guide.href} prefetch={false}><b>{guide.label}</b></Link></li>)}</ul>
          </div>
        </div>
      </section>
    </Shell>
  );
}
