'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './Preview.module.css';

type Level = {
  name: string;
  cabin: string;
  price: string;
  who: string;
  image: string;
  /** One line for each moment of the trip, in the order of `moments`. `null` means you handle it yourself. */
  days: (string | null)[];
};

const moments = ['Before you book', 'The plan', 'Landing', 'Appointment and big days', 'After you are home'];

const levels: Level[] = [
  {
    name: 'Guidance', cabin: 'You fly the same route', price: '$390', who: 'You book everything yourself and want an expert to check it first.',
    image: '/images/home/galata-tower.jpg',
    days: [
      'A one-hour call with an advisor. Your plan or quotes are read against our entry questions.',
      'A written shortlist from the ITO List, with our notes on each name.',
      null,
      null,
      null,
    ],
  },
  {
    name: 'Planned', cabin: 'The journey is arranged', price: '$1,900', who: 'You want the whole stay designed and reserved before you fly.',
    image: '/images/istanbul/ortakoy-mosque.jpg',
    days: [
      'Everything in Guidance: the call, the checks and the written shortlist.',
      'A day-by-day plan with hotels, tables and transfers reserved, and your appointment dates fitted into it.',
      'A driver we chose is waiting with your name.',
      'The day is built around your appointment times. Changes are handled before you travel.',
      null,
    ],
  },
  {
    name: 'Private', cabin: 'Someone is with you', price: 'from $4,900', who: 'You want a person in Istanbul on your side from landing to take-off.',
    image: '/images/istanbul/bosphorus-ferry.jpg',
    days: [
      'Everything in Planned, with one named advisor from the first message.',
      'Your plan, kept current by the same person if anything moves.',
      'An airport welcome and a private driver for the stay.',
      'An interpreter beside you at clinic visits, and your advisor reachable throughout.',
      'A follow-up after you are home, from the advisor you already know.',
    ],
  },
];

/** Three levels shown as the same trip, so the difference is what happens to you. */
export default function Levels() {
  const [active, setActive] = useState(1);
  const level = levels[active];

  return (
    <div className={styles.levels}>
      <div className={styles.levelTabs} role="tablist" aria-label="Service level">
        {levels.map((item, index) => (
          <button key={item.name} type="button" role="tab" aria-selected={index === active} onClick={() => setActive(index)}>
            <small>{item.cabin}</small>
            <strong>{item.name}</strong>
            <span>{item.price}</span>
          </button>
        ))}
      </div>

      <div className={styles.levelStage}>
        <figure className={styles.levelPhoto}>
          {levels.map((item, index) => (
            <Image key={item.name} src={item.image} alt="" fill sizes="(max-width: 980px) 100vw, 42vw" data-active={index === active} />
          ))}
          <figcaption>
            <span>Your trip with</span>
            <strong>{level.name}</strong>
            <p>{level.who}</p>
          </figcaption>
        </figure>

        <div className={styles.levelBody} aria-live="polite">
          <ol key={level.name}>
            {moments.map((moment, index) => {
              const text = level.days[index];
              return (
                <li key={moment} data-yours={text !== null} style={{ '--i': index } as React.CSSProperties}>
                  <b>{moment}</b>
                  <p>{text ?? 'You handle this yourself.'}</p>
                </li>
              );
            })}
          </ol>
          <div className={styles.levelFoot}>
            <p><b>{level.price}</b> fixed fee, agreed in writing before any work starts.</p>
            <a className={styles.button} href="#advisor">Ask about {level.name}<span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
      <p className={styles.tierNote}>A fixed fee, never a percentage, so we gain nothing from a more expensive choice. Treatment, hotels and tables are paid by you directly to the provider. Something larger than Private is quoted individually.</p>
    </div>
  );
}
