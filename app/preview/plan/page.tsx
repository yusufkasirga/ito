import Shell from '../Shell';
import styles from '../Preview.module.css';
import PlanBuilder from './PlanBuilder';

type Search = Promise<{ city?: string; days?: string; purpose?: string }>;

export default async function PlanPage({ searchParams }: { searchParams: Search }) {
  const initial = await searchParams;
  return (
    <Shell>
      <section className={styles.sectionTight}>
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Plan builder</p>
              <h1 style={{ fontSize: 'clamp(36px, 4.6vw, 60px)', marginTop: 12 }}>Build a realistic plan in two minutes.</h1>
            </div>
            <p>Change anything on the left and the days rearrange themselves. Each day explains why it is ordered the way it is. When it looks right, send it to an advisor to turn into bookings.</p>
          </header>
          <PlanBuilder initial={initial} />
        </div>
      </section>
    </Shell>
  );
}
