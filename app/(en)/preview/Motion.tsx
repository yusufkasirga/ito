'use client';

import { useEffect } from 'react';

/**
 * One small script for all the movement on the page.
 * - `[data-reveal]` gets `data-in` when it enters the viewport.
 * - `[data-scene]` gets `--p`, its scroll progress from 0 to 1, for pinned scenes.
 * - `[data-count]` counts up to its number the first time it is seen.
 * - `[data-drift]` rails move sideways on their own until someone touches them.
 * Without scripts, or with reduced motion, everything is simply visible.
 */
export default function Motion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-motion-root]');
    if (!root) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) return;

    const reveals = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
    const counters = [...root.querySelectorAll<HTMLElement>('[data-count]')];
    const scenes = [...root.querySelectorAll<HTMLElement>('[data-scene]')];
    const rails = [...root.querySelectorAll<HTMLElement>('[data-drift]')];

    const count = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix ?? '';
      const started = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - started) / 1400);
        el.textContent = `${Math.round(target * (1 - (1 - t) ** 3))}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    // Anything already on screen is shown before the hidden state is switched on.
    for (const el of reveals) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.dataset.in = 'true';
    }
    root.dataset.motion = 'on';

    const watcher = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        if (el.dataset.count !== undefined) count(el); else el.dataset.in = 'true';
        watcher.unobserve(el);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => { if (!el.dataset.in) watcher.observe(el); });
    counters.forEach((el) => watcher.observe(el));

    let queued = false;
    const measure = () => {
      queued = false;
      const height = window.innerHeight;
      for (const scene of scenes) {
        const box = scene.getBoundingClientRect();
        if (box.bottom < -height || box.top > height * 2) continue;
        const span = Math.max(1, box.height - height);
        scene.style.setProperty('--p', Math.min(1, Math.max(0, -box.top / span)).toFixed(4));
      }
    };
    const onScroll = () => { if (!queued) { queued = true; requestAnimationFrame(measure); } };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    // Rails drift sideways and turn back at each end.
    const stops = rails.map((rail) => {
      let direction = 1;
      let paused = false;
      let visible = false;
      let frame = 0;
      let position = rail.scrollLeft;
      const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
      seen.observe(rail);
      const hold = () => { paused = true; };
      const release = () => { paused = false; position = rail.scrollLeft; };
      rail.addEventListener('pointerenter', hold);
      rail.addEventListener('pointerleave', release);
      rail.addEventListener('touchstart', hold, { passive: true });
      rail.addEventListener('focusin', hold);
      rail.addEventListener('focusout', release);
      const step = () => {
        if (visible && !paused && !document.hidden) {
          const limit = rail.scrollWidth - rail.clientWidth;
          position += 0.45 * direction;
          if (position >= limit) { position = limit; direction = -1; }
          if (position <= 0) { position = 0; direction = 1; }
          rail.scrollLeft = position;
        }
        frame = requestAnimationFrame(step);
      };
      rail.dataset.drifting = 'true';
      frame = requestAnimationFrame(step);
      return () => { cancelAnimationFrame(frame); seen.disconnect(); };
    });

    return () => {
      watcher.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      stops.forEach((stop) => stop());
    };
  }, []);

  return null;
}
