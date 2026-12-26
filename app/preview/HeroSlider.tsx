'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Preview.module.css';

type Slide = {
  key: string;
  label: string;
  title: React.ReactNode;
  text: string;
  actions: { label: string; href: string; ghost?: boolean }[];
  film?: 'galata' | 'golden-horn' | 'balloons';
  photo?: string;
};

const slides: Slide[] = [
  {
    key: 'list', label: 'The ITO List · 2027',
    title: <>Türkiye, chosen <em>with evidence.</em></>,
    text: 'Clinics, hotels and tables that pass published checks. An advisor in Istanbul who plans your visit around them.',
    actions: [{ label: 'Talk to an advisor', href: '#advisor' }, { label: 'Build my plan', href: '/preview/plan', ghost: true }],
    film: 'galata',
  },
  {
    key: 'compare', label: 'Compare',
    title: <>The same six checks <em>for every name.</em></>,
    text: 'Every clinic, hotel and table answers the same questions. You see the proof, and what is still unanswered.',
    actions: [{ label: 'Open The ITO List', href: '#selection' }],
    film: 'golden-horn',
  },
  {
    key: 'plan', label: 'Plan',
    title: <>See your days <em>before you book.</em></>,
    text: 'Choose a city, the days and the reason for the trip. A realistic plan appears, with the reasoning behind each day.',
    actions: [{ label: 'Build my plan', href: '/preview/plan' }],
    film: 'balloons',
  },
  {
    key: 'advisor', label: 'Travel',
    title: <>Someone in Istanbul <em>on your side.</em></>,
    text: 'One advisor books it, checks it and answers when you message. You pay us. Nobody else does.',
    actions: [{ label: 'Talk to an advisor', href: '#advisor' }],
    photo: '/images/istanbul/bosphorus-ferry.jpg',
  },
];

/**
 * Full-screen opening that stays pinned while the visitor scrolls through four
 * pictures. Each step is also reachable from the numbered controls, so nothing
 * depends on scrolling. Films only load for the slide in view, and never when
 * motion or data use is restricted.
 */
export default function HeroSlider() {
  const root = useRef<HTMLElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [films, setFilms] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const allowed = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && !connection?.saveData;
    const timer = window.setTimeout(() => setFilms(allowed), 0);
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = root.current;
      if (!el) return;
      const travel = el.offsetHeight - window.innerHeight;
      const progress = travel > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / travel)) : 0;
      bar.current?.style.setProperty('transform', `scaleX(${progress})`);
      setActive(Math.min(slides.length - 1, Math.floor(progress * slides.length)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const go = useCallback((index: number) => {
    const el = root.current;
    if (!el) return;
    const travel = el.offsetHeight - window.innerHeight;
    const top = el.getBoundingClientRect().top + window.scrollY + (travel * (index + 0.05)) / slides.length;
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, []);

  return (
    <section ref={root} className={styles.slider} aria-roledescription="carousel" aria-label="What ITO does">
      <div className={styles.sliderStage}>
        {slides.map((slide, index) => (
          <div key={slide.key} className={styles.sliderMedia} data-active={index === active} aria-hidden="true">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slide.photo ?? `/videos/loops/${slide.film}-wide.jpg`} alt=""
              loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : 'auto'} decoding="async"
            />
            {slide.film && films && index === active && (
              <video src={`/videos/loops/${slide.film}-wide.mp4`} autoPlay muted loop playsInline tabIndex={-1} />
            )}
          </div>
        ))}
        <div className={styles.sliderShade} />
        <div className={`${styles.wrap} ${styles.sliderInner}`}>
          <div className={styles.sliderCopy}>
            {slides.map((slide, index) => {
              const Heading = index === 0 ? 'h1' : 'h2';
              return (
                <div
                  key={slide.key} className={styles.sliderText} data-active={index === active} inert={index !== active}
                  role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${slides.length}`}
                >
                  <p className={styles.label}>{slide.label}</p>
                  <Heading>{slide.title}</Heading>
                  <p className={styles.heroLede}>{slide.text}</p>
                  <div className={styles.heroActions}>
                    {slide.actions.map((action) => (
                      <Link key={action.label} className={`${styles.button} ${action.ghost ? styles.buttonGhost : styles.buttonLight}`} href={action.href}>
                        {action.label}{!action.ghost && <span aria-hidden="true">→</span>}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.sliderNav}>
            {slides.map((slide, index) => (
              <button key={slide.key} type="button" data-active={index === active} aria-current={index === active ? 'step' : undefined} onClick={() => go(index)}>
                <b>{String(index + 1).padStart(2, '0')}</b>{slide.label.split(' · ')[0]}
              </button>
            ))}
            <span className={styles.sliderTrack} aria-hidden="true"><span ref={bar} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
