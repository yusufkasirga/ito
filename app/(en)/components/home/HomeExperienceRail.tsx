'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useHomeJourney } from './HomeJourneyFlow';
import styles from './HomeExperienceRail.module.css';

const links = [
  { id: 'experience-culture', style: 'culture', label: 'Culture', name: 'Culture & city life' },
  { id: 'experience-food', style: 'food', label: 'Food', name: 'Food & local experiences' },
  { id: 'experience-coast', style: 'coast', label: 'Coast', name: 'Coast & slower journeys' },
] as const;

const stickyLayout = '(max-width: 720px) and (min-height: 500px)';

export default function HomeExperienceRail({ children }: { children: ReactNode }) {
  const { selectStyle } = useHomeJourney();
  const rail = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const cards = Array.from(rail.current?.querySelectorAll<HTMLElement>('article[id^="experience-"]') ?? []);
    const mobile = window.matchMedia(stickyLayout);
    let observer: IntersectionObserver | undefined;

    function syncLocation() {
      const id = location.hash.slice(1);
      setCurrent(cards.some((card) => card.id === id) ? id : undefined);
    }

    function observeCards() {
      observer?.disconnect();
      if (!mobile.matches || typeof IntersectionObserver === 'undefined') {
        syncLocation();
        return;
      }

      // A narrow reading line avoids switching categories while two cards are visible.
      const line = Math.round(window.innerHeight * .43);
      const bottom = window.innerHeight - line - 2;
      observer = new IntersectionObserver((entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setCurrent(visible.target.id);
      }, { rootMargin: `-${line}px 0px -${bottom}px 0px` });
      cards.forEach((card) => observer?.observe(card));
    }

    observeCards();
    window.addEventListener('resize', observeCards);
    window.addEventListener('hashchange', syncLocation);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', observeCards);
      window.removeEventListener('hashchange', syncLocation);
    };
  }, []);

  return (
    <div className={styles.rail} ref={rail}>
      <nav className={styles.navigation} aria-label="Find your travel style">
        {links.map(({ id, style, label, name }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={(event) => {
              if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) selectStyle(style);
            }}
            aria-label={name}
            aria-current={current === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
      {children}
    </div>
  );
}
