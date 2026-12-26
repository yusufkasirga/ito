'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Preview.module.css';

type Look = { key: string; name: string; line: string; image: string; href: string; open: string; film?: string };

const looks: Look[] = [
  { key: 'istanbul', name: 'Istanbul', line: 'Four days between two continents, planned hour by hour.', image: '/videos/loops/galata.jpg', film: '/videos/loops/galata.mp4', href: '/destinations/istanbul', open: 'Open the Istanbul page' },
  { key: 'hair', name: 'Hair restoration', line: 'Clinics compared on who operates, what is quoted and what follows.', image: '/images/home/hair-restoration.jpg', film: '/videos/loops/hair.mp4', href: '#selection', open: 'Compare clinics' },
  { key: 'cappadocia', name: 'Cappadocia', line: 'Balloons at dawn, valleys on foot, a cave room that is worth it.', image: '/videos/loops/balloons.jpg', film: '/videos/loops/balloons.mp4', href: '/destinations/cappadocia', open: 'Open Cappadocia' },
  { key: 'smile', name: 'A new smile', line: 'Dental work planned around healing days, not around a sales call.', image: '/videos/loops/smile.jpg', film: '/videos/loops/smile.mp4', href: '#selection', open: 'Compare clinics' },
  { key: 'bodrum', name: 'The Aegean', line: 'Bodrum and the coast, for recovery or for no reason at all.', image: '/videos/loops/bodrum.jpg', film: '/videos/loops/bodrum.mp4', href: '/destinations/bodrum', open: 'Open Bodrum' },
  { key: 'table', name: 'A table', line: 'Restaurants that locals book twice, with honest price bands.', image: '/videos/loops/table.jpg', film: '/videos/loops/table.mp4', href: '#selection', open: 'See the tables' },
  { key: 'antalya', name: 'Antalya', line: 'Old town mornings and a sea you can swim in until November.', image: '/videos/loops/antalya.jpg', film: '/videos/loops/antalya.mp4', href: '/destinations/antalya', open: 'Open Antalya' },
  { key: 'stay', name: 'A stay', line: 'Hotels judged on quiet, access and what happens when plans change.', image: '/videos/loops/golden-horn.jpg', film: '/videos/loops/golden-horn.mp4', href: '#selection', open: 'See the hotels' },
];

const DURATION = 1100;
const optimised = (src: string, width = 828) => `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`;

/**
 * The opening of the home page. One window stays still in the middle while the
 * visitor picks what brings them: the next picture opens from the foot of the
 * frame, where the picked choice sits. The choices hang on an arc and turn so
 * the picked one sits in front, and a ring around it fills until the next turn. Without scripts or motion it is a plain photo
 * with a list of links.
 */
export default function HeroLooks() {
  const [active, setActive] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cache = useRef(new Map<string, HTMLImageElement>());
  const shown = useRef(0);
  const frame = useRef(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(true);
  const [moved, setMoved] = useState(false);
  const idle = useRef(0);
  const drift = useRef<Animation | null>(null);
  const arc = useRef<HTMLUListElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [filmFor, setFilmFor] = useState(-1);
  const root = useRef<HTMLElement>(null);

  const load = useCallback((index: number) => new Promise<HTMLImageElement>((resolve, reject) => {
    const src = looks[index].image;
    const cached = cache.current.get(src);
    if (cached?.complete) return resolve(cached);
    const image = new window.Image();
    image.decoding = 'async';
    image.onload = () => { cache.current.set(src, image); resolve(image); };
    image.onerror = reject;
    image.src = optimised(src);
  }), []);

  // The new picture opens from the foot of the window, where the picked choice sits on the arc.
  const play = useCallback(async (from: number, to: number) => {
    const el = canvas.current;
    if (!el) return;
    let before: HTMLImageElement;
    let after: HTMLImageElement;
    try { [before, after] = await Promise.all([load(from), load(to)]); } catch { return; }
    const box = el.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    el.width = Math.round(box.width * ratio);
    el.height = Math.round(box.height * ratio);
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const paint = (image: HTMLImageElement, zoom: number) => {
      const scale = Math.max(el.width / image.naturalWidth, el.height / image.naturalHeight) * zoom;
      const width = image.naturalWidth * scale;
      const height = image.naturalHeight * scale;
      ctx.drawImage(image, (el.width - width) / 2, (el.height - height) / 2, width, height);
    };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = (t: number) => 1 - (1 - t) ** 4;
    const reach = Math.hypot(el.width / 2, el.height) * 1.04;
    const started = performance.now();
    cancelAnimationFrame(frame.current);
    drift.current?.cancel();
    el.dataset.on = 'true';
    const draw = (now: number) => {
      const time = still ? 1 : Math.min(1, Math.max(0, (now - started) / DURATION));
      const open = ease(time);
      ctx.clearRect(0, 0, el.width, el.height);
      paint(before, 1 + 0.05 * open);
      ctx.fillStyle = `rgb(7 21 33 / ${0.28 * Math.sin(Math.PI * time)})`;
      ctx.fillRect(0, 0, el.width, el.height);
      ctx.save();
      ctx.beginPath();
      ctx.arc(el.width / 2, el.height, reach * open, 0, Math.PI * 2);
      ctx.clip();
      paint(after, 1.14 - 0.14 * open);
      ctx.restore();
      if (time < 1) {
        ctx.beginPath();
        ctx.arc(el.width / 2, el.height, reach * open, 0, Math.PI * 2);
        ctx.strokeStyle = `rgb(255 255 255 / ${0.7 * (1 - time)})`;
        ctx.lineWidth = 3 * ratio;
        ctx.stroke();
        frame.current = requestAnimationFrame(draw);
      } else if (!still) {
        // A slow push in, so a still photograph never sits frozen.
        drift.current = el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.09) translateY(-1.5%)' }], { duration: 9000, easing: 'ease-out', fill: 'forwards' });
      }
    };
    frame.current = requestAnimationFrame(draw);
  }, [load]);

  useEffect(() => {
    if (shown.current === active) return;
    const from = shown.current;
    shown.current = active;
    play(from, active);
    load((active + 1) % looks.length).catch(() => {});
  }, [active, load, play]);

  // Where a look has a few seconds of film, it starts once the picture has assembled.
  useEffect(() => {
    const video = film.current;
    const src = looks[active].film;
    if (!video) return;
    video.pause();
    if (!src || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const start = window.setTimeout(() => {
      if (video.getAttribute('src') !== src) video.src = src;
      video.currentTime = 0;
      video.play().then(() => setFilmFor(active)).catch(() => {});
    }, active === 0 && shown.current === 0 ? 900 : DURATION);
    return () => window.clearTimeout(start);
  }, [active]);

  // The ring around the active choice is the clock: when it closes, the arc turns.
  // It waits while the opening is off screen and after a pick.
  useEffect(() => {
    const watcher = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: 0.4 });
    if (root.current) watcher.observe(root.current);
    const warm = window.setTimeout(() => load(1).catch(() => {}), 1500);
    return () => { watcher.disconnect(); window.clearTimeout(warm); window.clearTimeout(idle.current); cancelAnimationFrame(frame.current); };
  }, [load]);

  // On a phone the choices are a row: keep the active one in view without moving the page.
  useEffect(() => {
    const list = arc.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const item = list.children[active] as HTMLElement | undefined;
    if (!item) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.offsetWidth) / 2, behavior: still ? 'auto' : 'smooth' });
  }, [active]);

  const next = () => { setMoved(true); setActive((value) => (value + 1) % looks.length); };
  const pick = (index: number) => {
    setAuto(false);
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => setAuto(true), 14000);
    setMoved(true);
    setActive(index);
  };
  const look = looks[active];

  return (
    <section ref={root} className={styles.looks} aria-labelledby="hero-title">
      <div className={`${styles.wrap} ${styles.looksInner}`}>
        <h1 id="hero-title" className={styles.looksTitle}>
          <span>Türkiye, chosen</span>
          <em>with evidence.</em>
        </h1>

        <div className={styles.looksWindow}>
          <Image src={looks[0].image} alt="" fill priority sizes="(max-width: 640px) 70vw, 420px" />
          <canvas ref={canvas} aria-hidden="true" />
          <video ref={film} data-on={filmFor === active} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>

        {moved && <span key={active} className={styles.looksFlow} style={{ backgroundImage: `url("${optimised(looks[active].image, 256)}")` }} aria-hidden="true" />}

        <ul ref={arc} className={styles.looksArc} data-auto={auto && seen} aria-label="What brings you to Türkiye">
          {looks.map((item, index) => {
            let offset = index - active;
            if (offset > looks.length / 2 - 1) offset -= looks.length;
            if (offset < -looks.length / 2) offset += looks.length;
            const angle = (offset * 17 * Math.PI) / 180;
            const style = { '--x': `${(Math.sin(angle) * 34).toFixed(2)}%`, '--y': `${(Math.cos(angle) * 40).toFixed(2)}%` } as React.CSSProperties;
            return (
              <li key={item.key} style={style} data-active={index === active}>
                <button type="button" aria-pressed={index === active} onClick={() => pick(index)}>
                  <span className={styles.looksBubble}>
                    <Image src={item.image} alt="" width={96} height={96} />
                    {index === active && (
                      <svg className={styles.looksRing} viewBox="0 0 100 100" aria-hidden="true">
                        <circle cx="50" cy="50" r="47" pathLength={100} onAnimationEnd={next} />
                      </svg>
                    )}
                  </span>
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.looksNote}>
          <p><b>Pick what brings you.</b> The place changes. The questions we ask stay the same.</p>
          <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor">Talk to an advisor<span aria-hidden="true">→</span></a>
        </div>

        <div className={styles.looksCaption} aria-live="polite">
          <div key={active}>
            <strong>{look.name}</strong>
            <p>{look.line}</p>
            <Link href={look.href}>{look.open}<span aria-hidden="true"> →</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
