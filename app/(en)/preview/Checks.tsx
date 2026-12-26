'use client';

import { useState } from 'react';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

/**
 * The entry questions of each list category as a row of large cards, with where
 * the real entries stand on each. With motion on, the section pins and
 * the row slides sideways as the page scrolls; otherwise it is a rail that
 * scrolls by hand.
 */
export type CheckGroup = { id: string; label: string; total: number; rows: { id: string; label: string; question: string; verified: number; stated: number }[] };

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));

export default function Checks({ groups, t = homeText.method }: { groups: CheckGroup[]; t?: HomeText['method'] }) {
  const [category, setCategory] = useState(groups[0].id);
  const group = groups.find((item) => item.id === category) ?? groups[0];
  const rows = group.rows;

  return (
    <div className={styles.checksScene} data-scene>
      <div className={styles.checksPin}>
        <header className={`${styles.wrap} ${styles.checksHead}`}>
          <div>
            <p className={styles.label}>{t.label}</p>
            <h2 id="method-title">{t.title[0]} <em>{t.title[1]}</em></h2>
          </div>
          <div>
            <p>{t.lede}</p>
            <div className={styles.checksTabs} role="tablist" aria-label={t.tabsAria}>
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
                <p className={styles.checksProof}><b>{fill(t.stand, { n: group.total })}</b>{fill(t.standText, { verified: row.verified, stated: row.stated, open: group.total - row.verified - row.stated })}</p>
              </li>
            ))}
            <li className={styles.checksEnd}>
              <span className={styles.checksNo}>◆</span>
              <h3>{t.endTitle}</h3>
              <p>{t.endText}</p>
              <p className={styles.checksProof}><b>{t.endProofLabel}</b>{t.endProof}</p>
            </li>
          </ol>
        </div>
        <div className={`${styles.wrap} ${styles.checksBar}`} aria-hidden="true"><i /></div>
      </div>
    </div>
  );
}
