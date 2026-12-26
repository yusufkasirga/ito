'use client';

import { useState } from 'react';
import styles from './Preview.module.css';

/**
 * The entry questions of each list category as a row of large cards, with where
 * the real entries stand on each. With motion on, the section pins and
 * the row slides sideways as the page scrolls; otherwise it is a rail that
 * scrolls by hand.
 */
export type CheckGroup = { id: string; label: string; total: number; rows: { id: string; label: string; question: string; verified: number; stated: number }[] };

export default function Checks({ groups }: { groups: CheckGroup[] }) {
  const [category, setCategory] = useState(groups[0].id);
  const group = groups.find((item) => item.id === category) ?? groups[0];
  const rows = group.rows;

  return (
    <div className={styles.checksScene} data-scene>
      <div className={styles.checksPin}>
        <header className={`${styles.wrap} ${styles.checksHead}`}>
          <div>
            <p className={styles.label}>How we choose</p>
            <h2 id="method-title">The same questions. <em>For every place.</em></h2>
          </div>
          <div>
            <p>A place is on the ITO List only when every entry question is confirmed from a source we can cite. Until then it is shown as Reviewed, with what is still open.</p>
            <div className={styles.checksTabs} role="tablist" aria-label="What is being checked">
              {groups.map((item) => (
                <button key={item.id} type="button" role="tab" aria-selected={item.id === category} onClick={() => setCategory(item.id)}>{item.label}</button>
              ))}
            </div>
          </div>
        </header>
        <div className={styles.checksViewport}>
          <ol className={styles.checksTrack} key={category}>
            {rows.map((row, index) => (
              <li key={row.id}>
                <span className={styles.checksNo}>{String(index + 1).padStart(2, '0')}</span>
                <h3>{row.label}</h3>
                <p>{row.question}</p>
                <p className={styles.checksProof}><b>Where the {group.total} entries stand today</b>Confirmed independently for {row.verified}. Stated by the place itself for {row.stated}. Still open for {group.total - row.verified - row.stated}.</p>
              </li>
            ))}
            <li className={styles.checksEnd}>
              <span className={styles.checksNo}>◆</span>
              <h3>Two layers. Nothing for sale.</h3>
              <p>On the ITO List: every entry question confirmed. Reviewed: a place we have read that still has an open question, shown with the reason.</p>
              <p className={styles.checksProof}><b>Dated and sourced</b>Each entry shows the date its record was read and where each statement comes from.</p>
            </li>
          </ol>
        </div>
        <div className={`${styles.wrap} ${styles.checksBar}`} aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
