'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import HeroLoop from './HeroLoop';
import styles from './Preview.module.css';

const steps = [
  {
    title: <>Compare on <em>evidence.</em></>,
    text: 'Every clinic, hotel and table answers the same six questions. You see the proof, and what is still unanswered.',
    cta: { label: 'Open the ITO List', href: '#selection' },
    image: '/images/home/dental-veneers.jpg',
    card: { title: 'Two clinics, side by side', rows: [['Who performs the procedure', '5 / 5 · 3 / 5'], ['Written, itemised quote', '4 / 5 · 5 / 5'], ['Aftercare and follow-up', '5 / 5 · 4 / 5']] },
  },
  {
    title: <>See your days <em>before you book.</em></>,
    text: 'Choose a city, the days and the reason for the trip. A realistic plan appears, with the reasoning behind each day.',
    cta: { label: 'Build my plan', href: '/preview/plan' },
    loop: 'galata' as const,
    card: { title: 'Seven days in Istanbul', rows: [['Day 1', 'Arrive, meet the clinic'], ['Day 4', 'Galata and Beyoğlu'], ['Day 6', 'The Asian side for lunch']] },
  },
  {
    title: <>Travel with someone <em>on your side.</em></>,
    text: 'One advisor in Istanbul books it, checks it and answers when you message. You pay us. Nobody else does.',
    cta: { label: 'Talk to an advisor', href: '#advisor' },
    loop: 'golden-horn' as const,
    card: { title: 'Your advisor', rows: [['Airport welcome', 'Arranged'], ['Clinic appointments', 'Confirmed'], ['Table for two, Friday', 'Booked']] },
  },
];

/** Three pinned steps: the text scrolls, the picture beside it changes. */
export default function Story() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
      }
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach((node) => node && watcher.observe(node));
    return () => watcher.disconnect();
  }, []);

  return (
    <section className={styles.story} aria-label="How it works">
      <div className={`${styles.wrap} ${styles.storyGrid}`}>
        <div className={styles.storySteps}>
          {steps.map((step, index) => (
            <article key={step.cta.href} ref={(node) => { refs.current[index] = node; }} data-index={index} data-active={active === index} className={styles.storyStep}>
              <span className={styles.storyNo}>Step 0{index + 1}</span>
              <h2>{step.title}</h2>
              <p>{step.text}</p>
              <Link className={`${styles.button} ${styles.buttonLight}`} href={step.cta.href}>{step.cta.label}<span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
        <div className={styles.storyStage} aria-hidden="true">
          <div className={styles.storyFrame}>
            {steps.map((step, index) => (
              <div key={step.cta.href} className={styles.storyShot} data-active={active === index}>
                {step.loop ? <HeroLoop name={step.loop} /> : <Image src={step.image!} alt="" fill sizes="(max-width: 980px) 100vw, 600px" />}
                <div className={styles.storyCard}>
                  <b>{step.card.title}</b>
                  <ul>{step.card.rows.map(([label, value]) => <li key={label}><span>{label}</span><span>{value}</span></li>)}</ul>
                </div>
              </div>
            ))}
            <div className={styles.storyDots}>{steps.map((step, index) => <i key={step.cta.href} data-active={active === index} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
