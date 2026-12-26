'use client';

import { useEffect, useRef, useState } from 'react';
import { homeText, type HomeText } from '@/lib/i18n/home/en';
import styles from './Preview.module.css';

const lineIds = ['who', 'price', 'after', 'rush'];
const hotLines = [[], ['who'], ['price', 'rush'], ['after'], []];
const readingOk = [true, true, true, false];

/**
 * The three worries, shown on one made-up offer instead of described. The offer
 * stays pinned while each question lights up the line it is about, then the
 * card turns over to show how the same offer reads after our checks.
 */
export default function OfferScan({ t = homeText.why, arrow = homeText.arrow }: { t?: HomeText['why']; arrow?: string }) {
  const steps = t.steps;
  const items = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    items.current.forEach((item) => item && watcher.observe(item));
    return () => watcher.disconnect();
  }, []);

  const hot = hotLines[active];
  const turned = active === steps.length - 1;

  return (
    <div className={`${styles.wrap} ${styles.scan}`}>
      <div className={styles.scanStage} aria-hidden="true">
        <div className={styles.scanCard} data-turned={turned}>
          <div className={styles.scanFront}>
            <p className={styles.scanTag}>{t.frontTag}</p>
            <p className={styles.scanKind}>{t.kind}</p>
            <p className={styles.scanPrice} dir="ltr">{t.price}</p>
            <ul>
              {t.lines.map((line, index) => (
                <li key={lineIds[index]} data-hot={hot.includes(lineIds[index])}>
                  <span>{line.text}</span>
                  <em>{line.flag}</em>
                </li>
              ))}
            </ul>
            <p className={styles.scanCta}>{t.reserve}</p>
          </div>
          <div className={styles.scanBack}>
            <p className={styles.scanTag}>{t.backTag}</p>
            <p className={styles.scanKind}>{t.backKind}</p>
            <dl>
              {t.reading.map((row, index) => (
                <div key={row.label} data-ok={readingOk[index]}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.scanCta}>{t.backCta}</p>
          </div>
        </div>
        <div className={styles.scanDots}>{steps.map((step, index) => <i key={step.title} data-active={index === active} />)}</div>
      </div>
      <ol className={styles.scanSteps}>
        {steps.map((step, index) => (
          <li key={step.title} ref={(el) => { items.current[index] = el; }} data-index={index} data-active={index === active}>
            <span>{step.kicker}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            {step.ours ? <p className={styles.scanOurs}><b>{t.oursLabel}</b>{step.ours}</p> : null}
            {index === steps.length - 1 ? <a className={styles.button} href="#quote">{t.send}<span aria-hidden="true">{arrow}</span></a> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
