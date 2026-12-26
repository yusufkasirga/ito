'use client';

import { useState } from 'react';
import styles from './Preview.module.css';

export type Plan = { days: number; title: string; summary: string; todo: string[]; eat: string[] };

/** Ready-made plans for a city: pick a length, read what to do and what to eat. */
export default function CityPlans({ city, plans }: { city: string; plans: Plan[] }) {
  const [active, setActive] = useState(0);
  const plan = plans[active];

  return (
    <div className={styles.cpGrid}>
      <div className={styles.cpTabs} role="tablist" aria-label={`Plans for ${city}`}>
        {plans.map((item, index) => (
          <button key={item.days} type="button" role="tab" aria-selected={index === active} onClick={() => setActive(index)}>
            <b>{item.days}</b>
            <span>{item.days === 1 ? 'day' : 'days'}</span>
          </button>
        ))}
      </div>
      <div className={styles.cpBody} key={plan.days} aria-live="polite">
        <h3>{plan.title}</h3>
        <p className={styles.cpSummary}>{plan.summary}</p>
        <div className={styles.cpCols}>
          <div>
            <p className={styles.cpLabel}>What to do</p>
            <ol>{plan.todo.map((item, index) => <li key={item} style={{ '--i': index } as React.CSSProperties}>{item}</li>)}</ol>
          </div>
          <div>
            <p className={styles.cpLabel}>What to eat</p>
            <ul>{plan.eat.map((item, index) => <li key={item} style={{ '--i': index } as React.CSSProperties}>{item}</li>)}</ul>
            <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor">Fit this plan to my dates<span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </div>
  );
}
