'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { categories, criteria, entries, type CategoryId } from './data';
import styles from './Preview.module.css';

export const SHORTLIST_EVENT = 'ito:shortlist';
const LIMIT = 3;

/** Pick up to three places and read the same criteria side by side. */
export default function CompareTool({ advisorHref = '#advisor' }: { advisorHref?: string }) {
  const [category, setCategory] = useState<CategoryId>('clinics');
  const [picked, setPicked] = useState<Record<CategoryId, string[]>>({ clinics: ['clinic-a', 'clinic-b'], hotels: [], restaurants: [], transfers: [] });
  const meta = categories.find((item) => item.id === category)!;
  const list = entries.filter((entry) => entry.category === category);
  const chosen = list.filter((entry) => picked[category].includes(entry.id));
  const rows = criteria[category];

  function toggle(id: string) {
    setPicked((current) => {
      const ids = current[category];
      const next = ids.includes(id) ? ids.filter((item) => item !== id) : ids.length < LIMIT ? [...ids, id] : ids;
      return { ...current, [category]: next };
    });
  }

  function share() {
    const names = chosen.map((entry) => `${entry.name} (${entry.district})`).join(', ');
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: `I am comparing these ${meta.label.toLowerCase()}: ${names}.` }));
  }

  return (
    <div>
      <div className={styles.tabs} role="tablist" aria-label="Selection categories">
        {categories.map((item) => (
          <button key={item.id} type="button" role="tab" className={styles.tab} aria-selected={item.id === category} onClick={() => setCategory(item.id)}>{item.label}</button>
        ))}
      </div>
      <p className={styles.tabLede}><span>{meta.lede} Choose up to three to compare.</span><span className={styles.sampleFlag}>Sample data</span></p>

      <ul className={styles.cards}>
        {list.map((entry) => {
          const on = picked[category].includes(entry.id);
          const total = entry.scores.reduce((sum, score) => sum + score, 0);
          return (
            <li key={entry.id} className={`${styles.card} ${on ? styles.cardPicked : ''}`}>
              <div className={styles.cardImage}>
                <Image src={entry.image} alt="" fill sizes="(max-width: 640px) 100vw, 400px" />
                <span className={styles.mark}><i>{entry.mark === 'Distinguished' ? '◆◆' : '◆'}</i>ITO {entry.mark}</span>
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardMeta}>{entry.kind} · {entry.district}, {entry.city}</p>
                <h3><Link href={`/preview/selection/${entry.id}`} prefetch={false} style={{ textDecoration: 'none' }}>{entry.name}</Link></h3>
                <p className={styles.cardSummary}>{entry.summary}</p>
                <p className={styles.cardFacts}><span><b>{total}</b> / {rows.length * 5} on {rows.length} criteria</span><span>{entry.priceBand}</span></p>
                <button type="button" className={styles.pick} aria-pressed={on} disabled={!on && picked[category].length >= LIMIT} onClick={() => toggle(entry.id)}>
                  {on ? 'In comparison ✓' : 'Compare'}
                </button>
              </div>
            </li>
          );
        })}
      </ul>

      <section className={styles.compare} aria-live="polite" aria-label="Comparison">
        <div className={styles.compareHead}>
          <h3>Same questions, side by side</h3>
          <span className={styles.cardMeta}>{chosen.length} of {LIMIT} selected</span>
        </div>
        {chosen.length < 2 ? (
          <p className={styles.compareEmpty}>Choose at least two {meta.label.toLowerCase()} above to see how they answer the same {rows.length} questions.</p>
        ) : (
          <>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th scope="col">Criterion</th>
                    {chosen.map((entry) => <th key={entry.id} scope="col">{entry.name}<small>{entry.kind} · {entry.district}</small></th>)}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, index) => {
                    const best = Math.max(...chosen.map((entry) => entry.scores[index]));
                    const tie = chosen.every((entry) => entry.scores[index] === best);
                    return (
                      <tr key={row.id}>
                        <th scope="row">{row.label}<span>{row.question}</span></th>
                        {chosen.map((entry) => (
                          <td key={entry.id}>
                            <div className={`${styles.score} ${!tie && entry.scores[index] === best ? styles.scoreBest : ''}`}>
                              <span className={styles.scoreBar}><i style={{ width: `${entry.scores[index] * 20}%` }} /></span>
                              <b>{entry.scores[index]} / 5</b>
                            </div>
                            {entry.notes[index]}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                  <tr className={styles.openRow}>
                    <th scope="row">Still open<span>What we would ask before you pay anything.</span></th>
                    {chosen.map((entry) => <td key={entry.id}>{entry.openQuestion}</td>)}
                  </tr>
                  <tr>
                    <th scope="row">Typical price</th>
                    {chosen.map((entry) => <td key={entry.id}><b>{entry.priceBand}</b></td>)}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className={styles.compareFoot}>
              <p>A score is not a medical judgement. It records what we could verify, with the source and the date. Your advisor walks you through the evidence for the places you picked.</p>
              <a className={styles.button} href={advisorHref} onClick={share}>Ask an advisor about these<span aria-hidden="true">→</span></a>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
