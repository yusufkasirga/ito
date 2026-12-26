import HeroLoop from '../HeroLoop';
import Shell from '../Shell';
import styles from '../Preview.module.css';
import PlanBuilder from './PlanBuilder';

type Search = Promise<{ city?: string; days?: string; purpose?: string }>;

export default async function PlanPage({ searchParams }: { searchParams: Search }) {
  const initial = await searchParams;
  return (
    <Shell enquiryHref="/preview#advisor">
      <section className={styles.mediaHero} aria-labelledby="plan-title">
        <HeroLoop name="balloons" />
        <div className={styles.mediaShade} />
        <div className={`${styles.wrap} ${styles.mediaGrid}`} style={{ gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)' }}>
          <div>
            <p className={styles.label}>Plan builder</p>
            <h1 id="plan-title" style={{ fontSize: 'clamp(44px, 6.4vw, 96px)' }}>A realistic plan <em>in two minutes.</em></h1>
          </div>
          <p className={styles.heroLede}>Change anything and the days rearrange themselves. Each day explains its order. When it looks right, send it to an advisor to turn into bookings.</p>
        </div>
      </section>
      <section className={styles.sectionTight}>
        <div className={styles.wrap}>
          <PlanBuilder initial={initial} />
        </div>
      </section>
    </Shell>
  );
}
