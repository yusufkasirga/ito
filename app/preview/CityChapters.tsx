'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './Preview.module.css';

export type Chapter = { name: string; desc: string; image: string; alt: string; subject: string };

/**
 * The sights of a city told one screen at a time: the photograph stays pinned
 * and changes while each numbered note scrolls past it. Everything is ordinary
 * text in the page, so it reads the same without scripts or motion.
 */
export default function CityChapters({ chapters }: { chapters: Chapter[] }) {
  const steps = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const images = [...new Set(chapters.map((chapter) => chapter.image))];

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
      }
    }, { rootMargin: '-48% 0px -48% 0px' });
    steps.current.forEach((step) => step && watcher.observe(step));
    return () => watcher.disconnect();
  }, []);

  return (
    <div className={styles.csChapters}>
      <div className={styles.csStage} aria-hidden="true">
        {images.map((src) => (
          <div key={src} className={styles.csShot} data-active={chapters[active].image === src}>
            <Image src={src} alt="" fill sizes="100vw" />
          </div>
        ))}
        <div className={styles.csStageShade} />
        <p className={styles.csCount}><b>{String(active + 1).padStart(2, '0')}</b> / {String(chapters.length).padStart(2, '0')}</p>
        <p className={styles.csCaption}>Pictured: {chapters[active].subject}</p>
      </div>
      <ol className={`${styles.wrap} ${styles.csSteps}`}>
        {chapters.map((chapter, index) => (
          <li key={chapter.name} ref={(el) => { steps.current[index] = el; }} data-index={index} data-active={index === active}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{chapter.name}</h3>
            <p>{chapter.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
