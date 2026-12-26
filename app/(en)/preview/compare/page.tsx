import type { Metadata } from 'next';
import Link from 'next/link';
import AdvisorForm from '../AdvisorForm';
import CompareTool from '../CompareTool';
import Shell from '../Shell';
import { categories, criteria } from '../data';
import styles from '../Preview.module.css';

export const metadata: Metadata = { title: 'Compare the ITO List (preview)' };

export default function ComparePage() {
  return (
    <Shell>
      <section className={styles.cmpTop}>
        <div className={styles.wrap}>
          <p className={styles.crumbsDark}><Link href="/preview">Home</Link> / The ITO List / Compare</p>
          <h1>Compare up to three, <em>question by question.</em></h1>
          <p>Every place on the ITO List answers the same six questions for its category. Choose the ones you are considering and read the evidence side by side, including what is still unanswered.</p>
        </div>
      </section>

      <section className={styles.section} style={{ paddingTop: 56 }}>
        <div className={styles.wrap}>
          <CompareTool />
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} aria-labelledby="cmp-method">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>What the scores mean</p>
              <h2 id="cmp-method">Each number has <em>a question behind it.</em></h2>
            </div>
            <p>A score records what we could verify, with the source and the date. It is not a medical judgement, and no place can pay to change it.</p>
          </header>
          <div className={styles.cmpMethod}>
            {categories.map((category) => (
              <details key={category.id} open={category.id === 'clinics'}>
                <summary>{category.label}</summary>
                <ol>
                  {criteria[category.id].map((item) => (
                    <li key={item.id}><b>{item.label}</b><span>{item.question}</span><small>{item.evidence}</small></li>
                  ))}
                </ol>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="advisor" aria-labelledby="cmp-advisor">
        <div className={`${styles.wrap} ${styles.advisor}`}>
          <div>
            <p className={styles.label}>Talk to an advisor</p>
            <h2 id="cmp-advisor">Send us the names. <em>We show you the evidence.</em></h2>
            <p style={{ color: 'rgb(255 255 255 / 0.8)' }}>Press “Ask an advisor about these” above and your shortlist is added to the note for you.</p>
          </div>
          <AdvisorForm page="/preview/compare" />
        </div>
      </section>
    </Shell>
  );
}
