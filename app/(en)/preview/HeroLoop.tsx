'use client';

import { useEffect, useRef } from 'react';

/**
 * A two-second silent film loop behind an inner-page hero. The poster paints
 * first. The film only plays when motion and data use are not restricted.
 */
export default function HeroLoop({ name, className }: { name: 'galata' | 'balloons' | 'golden-horn' | 'call'; className?: string }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData) return;
    el.src = `/videos/loops/${name}.mp4`;
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    watcher.observe(el);
    return () => watcher.disconnect();
  }, [name]);

  return <video ref={video} className={className} poster={`/videos/loops/${name}.jpg`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
}
