import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';
import { ServiceBreadcrumb, ServiceShell } from '../services/_components/ServiceShell';
import styles from '../services/_components/ServicePages.module.css';

export const metadata: Metadata = {
  title: 'Business and Longer Stays — Itinerary of Türkiye',
  description: 'Browse ITO guides for business trips and life in Türkiye. Find practical information for your own research.',
  alternates: getStaticPageAlternates('/future-services'),
};

export default function FutureServicesPage() {
  return (
    <ServiceShell>
      <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="more-topics-title">
        <ServiceBreadcrumb current="Business and longer stays" />
        <div className={styles.privateHero}>
          <div className={styles.heroCopy}>
            <h1 id="more-topics-title">Business and <span>longer stays.</span></h1>
            <p className={styles.lede}>Start with our published guides to travel, work and everyday life in Türkiye.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primary} href="/blog?topic=business">Browse business and living guides</Link>
              <Link className={styles.textLink} href="/services/tourism">Explore private trip planning</Link>
            </div>
          </div>
          <EditorialPhoto src="/images/dest/izmir.jpg" alt="The seaside promenade in İzmir" caption="İzmir waterfront" sizes="(max-width: 760px) calc(100vw - 36px), 45vw" priority />
        </div>
      </section>
      <section className={styles.section} aria-label="Guide topics">
        <div className={styles.scopeGrid}>
          <div className={styles.scopePanel} id="business">
            <h2>Business trips</h2>
            <p>Research transport, neighbourhoods and practical arrangements for a work visit.</p>
            <Link className={styles.textLink} href="/blog?topic=business">Find business travel guides</Link>
          </div>
          <div className={styles.scopePanel} id="investment">
            <h2>Longer stays</h2>
            <p>Understand the questions to ask about housing and everyday expenses. Use current official sources and qualified local advice for individual decisions.</p>
            <Link className={styles.textLink} href="/blog/cost-of-living-turkey-2026">Read the cost-of-living guide</Link>
          </div>
        </div>
      </section>
    </ServiceShell>
  );
}
