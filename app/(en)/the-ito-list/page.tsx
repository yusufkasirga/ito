import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/app/(en)/preview/Shell';
import AdvisorForm from '@/app/(en)/preview/AdvisorForm';
import styles from '@/app/(en)/preview/Preview.module.css';
import { SITE_URL } from '@/lib/config';
import { formatChecked, getListEntries, getScan, listCategories, tierLabel, tierMeaning } from '@/lib/ito-list';
import { getStaticPageAlternates } from '@/lib/site-seo';
import local from './List.module.css';

const url = `${SITE_URL}/the-ito-list`;

export const metadata: Metadata = {
  title: 'The ITO List: clinics, hotels, restaurants and transfers in Türkiye, checked in the open',
  description: 'Hair transplant and dental clinics, hotels, restaurants and transfer companies in Türkiye, each checked against published questions. Every statement shows who made it and when we read it.',
  alternates: getStaticPageAlternates('/the-ito-list'),
  openGraph: { title: 'The ITO List', description: 'Places in Türkiye checked against published questions, with sources.', url, type: 'website', images: [DEFAULT_SHARE_IMAGE] },
};

export default function ItoListPage() {
  const entries = getListEntries();
  const scan = getScan();
  const examined = scan.categories.reduce((sum, row) => sum + row.examined, 0);
  const eliminated = scan.categories.reduce((sum, row) => sum + row.eliminated.reduce((n, item) => n + item.count, 0), 0);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'The ITO List',
    url,
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({ '@type': 'ListItem', position: index + 1, name: entry.name, url: `${url}/${entry.id}` })),
  };

  return (
    <Shell live>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className={styles.profileTop}>
        <div className={styles.wrap}>
          <p className={styles.crumbsDark}><Link href="/">ITO</Link> / The ITO List</p>
          <p className={styles.label}>A guide prepared from public information</p>
          <h1>The ITO List</h1>
          <p className={styles.profileLede} style={{ maxWidth: '62ch' }}>Places in Türkiye that we have checked against the same published questions. We take no payment from any of them. Each page shows what an independent source says, what the place says about itself, and what we do not know yet.</p>
          <dl className={styles.stats}>
            <div><dt>Places examined</dt><dd>{examined}</dd></div>
            <div><dt>Profiles published</dt><dd>{entries.length}</dd></div>
            <div><dt>Left out</dt><dd>{eliminated}</dd></div>
          </dl>
          <p className={styles.profileNote}>Last updated {formatChecked(scan.updatedISO)}. The order on this page is alphabetical. It is not a ranking, and nothing here is medical advice.</p>
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={styles.wrap}>
          <div className={styles.evidence}>
            <div className={styles.evidenceGood}><p className={styles.label}>{tierLabel.list}</p><p>{tierMeaning.list}</p></div>
            <div className={styles.evidenceOpen}><p className={styles.label}>{tierLabel.reviewed}</p><p>{tierMeaning.reviewed}</p></div>
          </div>

          {listCategories.map((category) => {
            const rows = entries.filter((entry) => entry.category === category.id);
            const counts = scan.categories.find((row) => row.category === category.id);
            if (!rows.length) return null;
            return (
              <div key={category.id} id={category.id}>
                <h2 className={styles.profileH2}>{category.label}</h2>
                <p className={styles.profileNote}>{category.lede}{counts ? ` ${counts.examined} examined so far, ${counts.published} published${counts.pending ? `, ${counts.pending} still being read` : ''}.` : ''}</p>
                <ul className={local.rows}>
                  {rows.map((entry) => (
                    <li key={entry.id}>
                      <Link href={`/the-ito-list/${entry.id}`} prefetch={false}>
                        <span className={entry.tier === 'list' ? local.tierList : local.tierReviewed}>{tierLabel[entry.tier]}</span>
                        <b>{entry.name}</b>
                        <span className={local.meta}>{entry.kind} · {entry.district}, {entry.city}</span>
                        <span className={local.sum}>{entry.summary}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <h2 className={styles.profileH2} id="left-out">Who we left out, and why</h2>
          <p className={styles.profileNote}>We do not name the places we leave out. We publish the reason and the number.</p>
          <ul className={styles.sources}>
            {scan.categories.flatMap((row) => row.eliminated.map((item) => (
              <li key={`${row.category}-${item.reason}`}>
                <div><strong>{item.count} {listCategories.find((c) => c.id === row.category)?.label.toLowerCase()} {item.count === 1 ? 'place' : 'places'}</strong><span>{item.reason}.</span></div>
              </li>
            )))}
          </ul>

          <div className={local.formWrap} id="advisor">
            <AdvisorForm title="Want a place checked for you?" page="/the-ito-list" context="Enquiry from The ITO List index." />
          </div>
          <p className={styles.byline}>Researched by the ITO Editorial Team. ITO receives no payment from any place on this page.</p>
        </div>
      </section>
    </Shell>
  );
}
