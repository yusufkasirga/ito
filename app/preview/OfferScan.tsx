'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Preview.module.css';

const lines = [
  { id: 'who', text: 'Performed by our expert medical team', flag: 'No name. No registration number.' },
  { id: 'price', text: 'All inclusive package', flag: 'Medication? A second night? Graft count in writing?' },
  { id: 'after', text: 'Lifetime guarantee', flag: 'Guaranteed by whom, and in which country?' },
  { id: 'rush', text: 'Only 3 places left this month', flag: 'Pressure is not information.' },
];

const steps = [
  { hot: [] as string[], kicker: 'The offer', title: 'It arrives within minutes, and it looks complete.', text: 'Ask one clinic for a price and ten will write to you. Most are honest. Some are not. From abroad they look exactly the same.' },
  { hot: ['who'], kicker: 'Question 1', title: 'Who will actually do the procedure?', text: 'In high-volume clinics the doctor on the website is not always the person in the room.', ours: 'We ask in writing who performs each stage, and check that person is registered.' },
  { hot: ['price', 'rush'], kicker: 'Question 2', title: 'What does the price leave out?', text: 'Packages count different things: grafts, crowns, nights, medication, a second visit.', ours: 'We put itemised quotes side by side, so you see the real total before any deposit.' },
  { hot: ['after'], kicker: 'Question 3', title: 'Who answers once you are home?', text: 'Results show months later, when the sales contact has moved on to the next patient.', ours: 'We check how follow-up works before you travel, and stay reachable after you leave.' },
  { hot: [], kicker: 'What you get from us', title: 'The same offer, read by someone on your side.', text: 'One page per place: what we could verify, where we looked, and what is still open. Then you decide.' },
];

const reading = [
  { label: 'Operating doctor', value: 'Named in writing, registration checked', ok: true },
  { label: 'Quote', value: 'Itemised line by line, valid 60 days', ok: true },
  { label: 'Follow-up', value: 'Photo check-ins to month 12', ok: true },
  { label: 'Still open', value: 'Who pays for travel if a revision is needed', ok: false },
];

/**
 * The three worries, shown on one made-up offer instead of described. The offer
 * stays pinned while each question lights up the line it is about, then the
 * card turns over to show how the same offer reads after our checks.
 */
export default function OfferScan() {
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

  const hot = steps[active].hot;
  const turned = active === steps.length - 1;

  return (
    <div className={`${styles.wrap} ${styles.scan}`}>
      <div className={styles.scanStage} aria-hidden="true">
        <div className={styles.scanCard} data-turned={turned}>
          <div className={styles.scanFront}>
            <p className={styles.scanTag}>Illustrative offer · not a real clinic</p>
            <p className={styles.scanKind}>Hair transplant in Istanbul</p>
            <p className={styles.scanPrice}>$1,990</p>
            <ul>
              {lines.map((line) => (
                <li key={line.id} data-hot={hot.includes(line.id)}>
                  <span>{line.text}</span>
                  <em>{line.flag}</em>
                </li>
              ))}
            </ul>
            <p className={styles.scanCta}>Reserve now</p>
          </div>
          <div className={styles.scanBack}>
            <p className={styles.scanTag}>The same offer after six checks · illustrative</p>
            <p className={styles.scanKind}>What we could verify</p>
            <dl>
              {reading.map((row) => (
                <div key={row.label} data-ok={row.ok}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.scanCta}>Now you can compare it</p>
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
            {step.ours ? <p className={styles.scanOurs}><b>What we do</b>{step.ours}</p> : null}
            {index === steps.length - 1 ? <a className={styles.button} href="#selection">See a comparison<span aria-hidden="true">→</span></a> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
