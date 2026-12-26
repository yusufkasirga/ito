import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import type { Metadata } from 'next';
import Link from 'next/link';
import Shell from '@/app/(en)/preview/Shell';
import AdvisorForm from '@/app/(en)/preview/AdvisorForm';
import ListDuel from '@/app/(en)/preview/ListDuel';
import { getDuelGroups } from '@/app/(en)/preview/duelGroups';
import styles from '@/app/(en)/preview/Preview.module.css';
import { SITE_URL } from '@/lib/config';
import { getStaticPageAlternates } from '@/lib/site-seo';

const url = `${SITE_URL}/the-ito-list/compare`;

export const metadata: Metadata = {
  title: 'Compare places on the ITO List, side by side',
  description: 'Put two or three clinics, hotels, restaurants or transfer companies from the ITO List next to each other and read how each answers the same entry questions, with what is still unconfirmed.',
  alternates: getStaticPageAlternates('/the-ito-list/compare'),
  openGraph: { title: 'Compare places on the ITO List', description: 'The same entry questions, read side by side. No scores.', url, type: 'website', images: [DEFAULT_SHARE_IMAGE] },
};

export default function ComparePage() {
  const groups = getDuelGroups();

  return (
    <Shell live>
      <section className={styles.profileTop}>
        <div className={styles.wrap}>
          <p className={styles.crumbsDark}><Link href="/">ITO</Link> / <Link href="/the-ito-list">The ITO List</Link> / Compare</p>
          <p className={styles.label}>Side by side</p>
          <h1 className={styles.compareTitle}>The same questions. <em>Two or three places.</em></h1>
          <p className={styles.compareLead}>Choose a category, then two or three entries. Each row shows what could be confirmed, who said it and the date we read it. There are no scores, and nothing here is a medical judgement.</p>
        </div>
      </section>

      <section className={styles.compareBody}>
        <div className={styles.wrap}>
          <ListDuel groups={groups} max={3} />
        </div>
      </section>

      <section className={styles.section} id="advisor" aria-labelledby="compare-ask">
        <div className={`${styles.wrap} ${styles.compareAsk}`}>
          <div>
            <p className={styles.label}>Still undecided?</p>
            <h2 id="compare-ask">Send us the places. <em>We put the open questions in writing.</em></h2>
            <p>An advisor in Istanbul reads your note and replies within one working day. The first reply is free.</p>
          </div>
          <AdvisorForm compact page="/the-ito-list/compare" context="Sent from the comparison page" />
        </div>
      </section>
    </Shell>
  );
}
