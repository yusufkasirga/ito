'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import styles from './HomeItineraryPreview.module.css';

export type ItineraryDay = {
  area: string;
  plan: string;
  pace: string;
  reason: string;
  adaptation: string;
  transport: string;
  mapLabel: string;
  image: string;
  alt: string;
  credit?: { name: string; source: string; license: string };
};

const scrollTour = '(min-width: 1081px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)';
const readingLine = .42;

export default function HomeItineraryPreview({ days }: { days: readonly [ItineraryDay, ItineraryDay, ItineraryDay] }) {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<HTMLOListElement>(null);
  const day = days[active];

  useEffect(() => {
    const steps = Array.from(stepsRef.current?.children ?? []);
    const media = window.matchMedia(scrollTour);
    if (typeof IntersectionObserver === 'undefined') return;

    let observer: IntersectionObserver | undefined;
    function refreshObserver() {
      observer?.disconnect();
      if (!media.matches) return;

      // Track the day card passing the reading line beside the sticky preview.
      const line = Math.round(window.innerHeight * readingLine);
      observer = new IntersectionObserver((entries) => {
        const entry = entries.find((item) => item.isIntersecting);
        if (entry) setActive(steps.indexOf(entry.target));
      }, { rootMargin: `-${line}px 0px -${window.innerHeight - line - 2}px 0px` });
      steps.forEach((step) => observer?.observe(step));
    }

    refreshObserver();
    window.addEventListener('resize', refreshObserver);
    media.addEventListener('change', refreshObserver);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', refreshObserver);
      media.removeEventListener('change', refreshObserver);
    };
  }, []);

  function selectDay(index: number) {
    setActive(index);
    const step = stepsRef.current?.children.item(index);
    if (!step || !window.matchMedia(scrollTour).matches) return;

    const rect = step.getBoundingClientRect();
    const top = window.scrollY + rect.top + rect.height / 2 - window.innerHeight * readingLine;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  return (
    <div className={styles.story}>
      <div className={styles.preview}>
        <figure className={styles.photo} id="sample-route-photo">
          <Image
            key={day.image}
            src={day.image}
            alt={day.alt}
            fill
            sizes="(max-width: 760px) calc(100vw - 36px), (max-width: 1080px) calc(100vw - 56px), (max-width: 1440px) 56vw, 800px"
          />
          <figcaption className={styles.caption}>
            <div>
              <strong>{day.area}</strong>
              <span>{day.pace}</span>
            </div>
            {day.credit && (
              <small><a href={day.credit.source}>{day.credit.name}</a> · <a href={day.credit.license}>CC BY-SA 4.0</a> · Resized</small>
            )}
          </figcaption>
        </figure>
        <div className={styles.map} aria-hidden="true" data-day={active + 1}>
          <span className={styles.northBank} />
          <span className={styles.oldCity} />
          <span className={styles.asianSide} />
          <span className={styles.walk} />
          <span className={styles.ferry} />
          <span className={styles.mapName}>Istanbul</span>
          <span className={styles.waterway}>Bosphorus</span>
          {days.map((stop, index) => (
            <span className={styles.pin} key={stop.area} data-stop={index + 1} data-active={index === active}>
              {index + 1}
            </span>
          ))}
          <span className={styles.mapLegend}><i /> Ferry crossing</span>
        </div>
        <div className={styles.days} role="group" aria-label="Choose an itinerary day">
          {days.map((stop, index) => (
            <button
              key={stop.area}
              type="button"
              aria-pressed={index === active}
              aria-controls="sample-route-photo"
              onClick={() => selectDay(index)}
            >
              <span>Day {index + 1}</span>
              <strong>{stop.mapLabel}</strong>
            </button>
          ))}
        </div>
      </div>
      <ol className={styles.steps} ref={stepsRef} role="list">
        {days.map((stop, index) => (
          <li key={stop.area} data-route-day={index + 1} data-active={index === active}>
            <header className={styles.stepHeader}>
              <span>Day {index + 1}</span>
              <span>{stop.pace}</span>
            </header>
            <h4>{stop.area}</h4>
            <p className={styles.plan}>{stop.plan}</p>
            <p className={styles.transport}>{stop.transport}</p>
            <dl className={styles.notes}>
              <div>
                <dt>Why it works</dt>
                <dd>{stop.reason}</dd>
              </div>
              <div>
                <dt>Ways to adapt</dt>
                <dd>{stop.adaptation}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </div>
  );
}
