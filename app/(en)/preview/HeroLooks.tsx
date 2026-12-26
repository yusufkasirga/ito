'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './Preview.module.css';

type Look = { key: string; name: string; line: string; image: string; href: string; open: string; film?: string };

const looks: Look[] = [
  { key: 'istanbul', name: 'Istanbul', line: 'Four days between two continents, planned hour by hour.', image: '/videos/loops/galata.jpg', film: '/videos/loops/galata.mp4', href: '/destinations/istanbul', open: 'Open the Istanbul page' },
  { key: 'hair', name: 'Hair restoration', line: 'Clinics compared on who operates, what is quoted and what follows.', image: '/images/home/hair-restoration.jpg', href: '#selection', open: 'Compare clinics' },
  { key: 'cappadocia', name: 'Cappadocia', line: 'Balloons at dawn, valleys on foot, a cave room that is worth it.', image: '/videos/loops/balloons.jpg', film: '/videos/loops/balloons.mp4', href: '/destinations/cappadocia', open: 'Open Cappadocia' },
  { key: 'smile', name: 'A new smile', line: 'Dental work planned around healing days, not around a sales call.', image: '/images/home/dental-veneers.jpg', href: '#selection', open: 'Compare clinics' },
  { key: 'bodrum', name: 'The Aegean', line: 'Bodrum and the coast, for recovery or for no reason at all.', image: '/images/dest/bodrum.jpg', href: '/destinations/bodrum', open: 'Open Bodrum' },
  { key: 'table', name: 'A table', line: 'Restaurants that locals book twice, with honest price bands.', image: '/images/home/turkish-breakfast.jpg', href: '#selection', open: 'See the tables' },
  { key: 'antalya', name: 'Antalya', line: 'Old town mornings and a sea you can swim in until November.', image: '/images/dest/antalya.jpg', href: '/destinations/antalya', open: 'Open Antalya' },
  { key: 'stay', name: 'A stay', line: 'Hotels judged on quiet, access and what happens when plans change.', image: '/videos/loops/golden-horn.jpg', film: '/videos/loops/golden-horn.mp4', href: '#selection', open: 'See the hotels' },
];

const COLS = 20;
const ROWS = 26;
const DURATION = 1150;
const optimised = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=828&q=75`;

/**
 * The opening of the home page. One window stays still in the middle while the
 * visitor picks what brings them: the picture inside breaks into tiles and the
 * next one assembles in the same frame. The choices hang on an arc and turn so
 * the picked one sits in front. Without scripts or motion it is a plain photo
 * with a list of links.
 */
export default function HeroLooks() {
  const [active, setActive] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cache = useRef(new Map<string, HTMLImageElement>());
  const shown = useRef(0);
  const frame = useRef(0);
  const auto = useRef(true);
  const idle = useRef(0);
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

  // Break the old picture into tiles and assemble the new one in its place.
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
    const cover = (image: HTMLImageElement) => {
      const scale = Math.max(el.width / image.naturalWidth, el.height / image.naturalHeight);
      const width = el.width / scale;
      const height = el.height / scale;
      return { x: (image.naturalWidth - width) / 2, y: (image.naturalHeight - height) / 2, width, height };
    };
    const a = cover(before);
    const b = cover(after);
    const tw = el.width / COLS;
    const th = el.height / ROWS;
    const tiles = Array.from({ length: COLS * ROWS }, (_, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const spread = Math.hypot(col - COLS / 2, row - ROWS / 2) / Math.hypot(COLS / 2, ROWS / 2);
      return { col, row, delay: spread * 0.22 + Math.random() * 0.2, dx: (Math.random() - 0.5) * el.width * 0.5, dy: (Math.random() - 0.7) * el.height * 0.4 };
    });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ease = (t: number) => 1 - (1 - t) ** 3;
    const started = performance.now();
    cancelAnimationFrame(frame.current);
    el.dataset.on = 'true';
    const draw = (now: number) => {
      const time = still ? 1 : Math.min(1, (now - started) / DURATION);
      ctx.clearRect(0, 0, el.width, el.height);
      ctx.fillStyle = '#e7e1d6';
      ctx.fillRect(0, 0, el.width, el.height);
      for (const tile of tiles) {
        const out = Math.min(1, Math.max(0, (time - tile.delay * 0.6) / 0.42));
        const into = ease(Math.min(1, Math.max(0, (time - 0.3 - tile.delay * 0.6) / 0.46)));
        const x = tile.col * tw;
        const y = tile.row * th;
        if (into > 0) {
          const s = into;
          ctx.globalAlpha = into;
          ctx.drawImage(after, b.x + (tile.col / COLS) * b.width, b.y + (tile.row / ROWS) * b.height, b.width / COLS, b.height / ROWS,
            x - tile.dx * (1 - into) + (tw * (1 - s)) / 2, y - tile.dy * (1 - into) + (th * (1 - s)) / 2, tw * s + 0.6, th * s + 0.6);
        }
        if (out < 1) {
          const s = 1 - out;
          ctx.globalAlpha = 1 - out;
          ctx.drawImage(before, a.x + (tile.col / COLS) * a.width, a.y + (tile.row / ROWS) * a.height, a.width / COLS, a.height / ROWS,
            x + tile.dx * ease(out) + (tw * (1 - s)) / 2, y + tile.dy * ease(out) + (th * (1 - s)) / 2, tw * s + 0.6, th * s + 0.6);
        }
      }
      ctx.globalAlpha = 1;
      if (time < 1) frame.current = requestAnimationFrame(draw);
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

  // Turn through the looks on its own; a pick pauses it for a while.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let visible = true;
    const watcher = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.4 });
    if (root.current) watcher.observe(root.current);
    const warm = window.setTimeout(() => load(1).catch(() => {}), 1500);
    const timer = window.setInterval(() => {
      if (auto.current && visible && !document.hidden) setActive((value) => (value + 1) % looks.length);
    }, 5200);
    return () => { watcher.disconnect(); window.clearTimeout(warm); window.clearInterval(timer); window.clearTimeout(idle.current); cancelAnimationFrame(frame.current); };
  }, [load]);

  const pick = (index: number) => {
    auto.current = false;
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => { auto.current = true; }, 14000);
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

        <ul className={styles.looksArc} aria-label="What brings you to Türkiye">
          {looks.map((item, index) => {
            let offset = index - active;
            if (offset > looks.length / 2 - 1) offset -= looks.length;
            if (offset < -looks.length / 2) offset += looks.length;
            const angle = (offset * 17 * Math.PI) / 180;
            const style = { '--x': `${(Math.sin(angle) * 34).toFixed(2)}%`, '--y': `${(Math.cos(angle) * 40).toFixed(2)}%` } as React.CSSProperties;
            return (
              <li key={item.key} style={style} data-active={index === active}>
                <button type="button" aria-pressed={index === active} onClick={() => pick(index)}>
                  <span className={styles.looksBubble}><Image src={item.image} alt="" width={96} height={96} /></span>
                  <span>{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className={styles.looksNote}>
          <p><b>Pick what brings you.</b> The place changes. The questions we ask stay the same.</p>
          <a className={styles.button} href="#advisor">Talk to an advisor<span aria-hidden="true">→</span></a>
        </div>

        <div className={styles.looksCaption} aria-live="polite">
          <strong>{look.name}</strong>
          <p>{look.line}</p>
          <Link href={look.href}>{look.open}<span aria-hidden="true"> →</span></Link>
        </div>
      </div>
    </section>
  );
}
