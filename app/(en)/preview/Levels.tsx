'use client';

import Image from 'next/image';
import { useState } from 'react';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

const images = ['/images/home/galata-tower.jpg', '/images/istanbul/ortakoy-mosque.jpg', '/images/istanbul/bosphorus-ferry.jpg'];

/** Three levels shown as the same trip, so the difference is what happens to you. */
export default function Levels({ t = homeText.service, arrow = homeText.arrow }: { t?: HomeText['service']; arrow?: string }) {
  const levels = t.levels;
  const moments = t.moments;
  const [active, setActive] = useState(1);
  const level = levels[active];

  return (
    <div className={styles.levels}>
      <div className={styles.levelTabs} role="tablist" aria-label={t.tabsAria}>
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
            <Image key={item.name} src={images[index]} alt="" fill sizes="(max-width: 980px) 100vw, 42vw" data-active={index === active} />
          ))}
          <figcaption>
            <span>{t.tripWith}</span>
            <strong>{level.name}</strong>
            <p>{level.who}</p>
          </figcaption>
        </figure>

        <div className={styles.levelBody} aria-live="polite">
          <ol key={level.name}>
            {moments.map((moment, index) => {
              const text = level.days[index];
              return (
                <li key={moment} data-yours={text !== ''} style={{ '--i': index } as React.CSSProperties}>
                  <b>{moment}</b>
                  <p>{text || t.yourself}</p>
                </li>
              );
            })}
          </ol>
          <div className={styles.levelFoot}>
            <p><b>{level.price}</b> {t.fee}</p>
            <a className={styles.button} href="#advisor">{t.ask.replace('{level}', level.name)}<span aria-hidden="true">{arrow}</span></a>
          </div>
        </div>
      </div>
      <p className={styles.tierNote}>{t.note}</p>
    </div>
  );
}
