'use client';

import { useState } from 'react';
import { categories, criteria, type CategoryId } from './data';
import styles from './Preview.module.css';

/**
 * The six checks as a row of large cards. With motion on, the section pins and
 * the row slides sideways as the page scrolls; otherwise it is a rail that
 * scrolls by hand.
 */
export default function Checks() {
  const [category, setCategory] = useState<CategoryId>('clinics');
  const rows = criteria[category];

  return (
    <div className={styles.checksScene} data-scene>
      <div className={styles.checksPin}>
        <header className={`${styles.wrap} ${styles.checksHead}`}>
          <div>
            <p className={styles.label}>How we choose</p>
            <h2 id="method-title">Six checks. <em>The same for everyone.</em></h2>
          </div>
          <div>
            <p>A place enters the ITO List when it passes every check, and leaves the day it stops passing.</p>
            <div className={styles.checksTabs} role="tablist" aria-label="What is being checked">
              {categories.map((item) => (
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
                <p className={styles.checksProof}><b>What we keep on file</b>{row.evidence}</p>
              </li>
            ))}
            <li className={styles.checksEnd}>
              <span className={styles.checksNo}>◆</span>
              <h3>Two layers. Nothing for sale.</h3>
              <p>On the ITO List: a place that passes all six. Reviewed: a place we have looked at that has not passed yet, with the reason shown.</p>
              <p className={styles.checksProof}><b>Re-checked on a schedule</b>Each entry shows the date it was last verified. A serious complaint triggers a review at once.</p>
            </li>
          </ol>
        </div>
        <div className={`${styles.wrap} ${styles.checksBar}`} aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
