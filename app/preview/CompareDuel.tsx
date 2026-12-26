'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SHORTLIST_EVENT } from './CompareTool';
import { categories, criteria, entries, type CategoryId } from './data';
import styles from './Preview.module.css';

const firstTwo = (category: CategoryId) => entries.filter((entry) => entry.category === category).slice(0, 2).map((entry) => entry.id);

/** Two places, the same six questions, read side by side. */
export default function CompareDuel() {
  const [category, setCategory] = useState<CategoryId>('clinics');
  const [picked, setPicked] = useState<string[]>(firstTwo('clinics'));
  const meta = categories.find((item) => item.id === category)!;
  const list = entries.filter((entry) => entry.category === category);
  const pair = picked.map((id) => list.find((entry) => entry.id === id)).filter((entry) => entry !== undefined);
  const rows = criteria[category];

  const change = (next: CategoryId) => { setCategory(next); setPicked(firstTwo(next)); };
  // A new pick replaces the one chosen longest ago, so two always stay on screen.
  const pick = (id: string) => setPicked((current) => (current.includes(id) ? current : [current[1], id]));
  const share = () => {
    const names = pair.map((entry) => `${entry.name} (${entry.district})`).join(', ');
    window.dispatchEvent(new CustomEvent(SHORTLIST_EVENT, { detail: `I am comparing these ${meta.label.toLowerCase()}: ${names}.` }));
  };

  return (
    <div className={styles.duel}>
      <div className={styles.duelBar}>
        <div className={styles.duelTabs} role="tablist" aria-label="List categories">
          {categories.map((item) => (
            <button key={item.id} type="button" role="tab" aria-selected={item.id === category} onClick={() => change(item.id)}>{item.label}</button>
          ))}
        </div>
        <span className={styles.sampleFlag}>Sample data</span>
      </div>

      <ul className={styles.duelPicks} aria-label={`Choose two ${meta.label.toLowerCase()}`}>
        {list.map((entry) => (
          <li key={entry.id}>
            <button type="button" aria-pressed={picked.includes(entry.id)} onClick={() => pick(entry.id)}>
              <Image src={entry.image} alt="" width={44} height={44} />
              <span><b>{entry.name}</b><small>{entry.kind} · {entry.district}</small></span>
            </button>
          </li>
        ))}
      </ul>

      <div className={styles.duelStage} aria-live="polite">
        <div className={styles.duelHeads}>
          {pair.map((entry) => {
            const total = entry.scores.reduce((sum, score) => sum + score, 0);
            const share100 = Math.round((total / (rows.length * 5)) * 100);
            return (
              <article key={entry.id} className={styles.duelHead}>
                <Image src={entry.image} alt="" fill sizes="(max-width: 640px) 50vw, 520px" />
                <div>
                  <p className={styles.duelMark}><i>{entry.mark === 'Distinguished' ? '◆◆' : '◆'}</i>ITO {entry.mark}</p>
                  <h3><Link href={`/preview/selection/${entry.id}`} prefetch={false}>{entry.name}</Link></h3>
                  <p>{entry.kind} · {entry.district}, {entry.city}</p>
                </div>
                <div className={styles.duelDial} style={{ '--v': share100 } as React.CSSProperties}>
                  <b>{total}</b><small>of {rows.length * 5}</small>
                </div>
              </article>
            );
          })}
        </div>

        <ol className={styles.duelRows}>
          {rows.map((row, index) => {
            const best = Math.max(...pair.map((entry) => entry.scores[index]));
            const tie = pair.every((entry) => entry.scores[index] === best);
            return (
              <li key={row.id}>
                <p className={styles.duelQ}><b>{row.label}</b><span>{row.question}</span></p>
                <div className={styles.duelCells}>
                  {pair.map((entry) => (
                    <div key={entry.id} data-best={!tie && entry.scores[index] === best}>
                      <span className={styles.duelMeter}><i style={{ width: `${entry.scores[index] * 20}%` }} /></span>
                      <b>{entry.scores[index]}<small> / 5</small></b>
                      <p>{entry.notes[index]}</p>
                    </div>
                  ))}
                </div>
              </li>
            );
          })}
          <li className={styles.duelOpen}>
            <p className={styles.duelQ}><b>Still open</b><span>What we would ask before you pay anything.</span></p>
            <div className={styles.duelCells}>{pair.map((entry) => <div key={entry.id}><p>{entry.openQuestion}</p></div>)}</div>
          </li>
          <li>
            <p className={styles.duelQ}><b>Typical price</b><span>Paid to the provider, never to us.</span></p>
            <div className={styles.duelCells}>{pair.map((entry) => <div key={entry.id}><b className={styles.duelPrice}>{entry.priceBand}</b></div>)}</div>
          </li>
        </ol>

        <div className={styles.duelFoot}>
          <p>A score is not a medical judgement. It records what we could verify, with the source and the date.</p>
          <div>
            <Link className={`${styles.button} ${styles.buttonGhost}`} href="/preview/compare">Open the full comparison</Link>
            <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor" onClick={share}>Ask an advisor about these<span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </div>
  );
}
