'use client';

import { useEffect, useState } from 'react';
import Icon from '../components/Icon';
import styles from './ArticleOffer.module.css';

/** While one of these is on screen the page already shows a way to write, so the bar steps aside. */
const QUIET = '[data-offer-quiet], #advisor, #ask-ito, footer';

/** WhatsApp bar at the bottom of small screens, from the end of the opening picture on. */
export default function OfferBar({ href, formHref, title, sub, form, close }: { href: string; formHref: string; title: string; sub: string; form: string; close: string }) {
  const [shown, setShown] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (closed) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const height = window.innerHeight;
      // Looked up each time: the enquiry section above the footer mounts after hydration.
      const quiet = [...document.querySelectorAll(QUIET)].some((element) => {
        const box = element.getBoundingClientRect();
        return box.height > 0 && box.bottom > 80 && box.top < height - 40;
      });
      setShown(!quiet);
    };
    const queue = () => { frame ||= requestAnimationFrame(measure); };
    queue();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, [closed]);

  if (closed) return null;
  return (
    <div className={styles.bar} data-shown={shown || undefined} data-wa-source="article-bar">
      <a className={styles.barMain} href={href} target="_blank" rel="noopener noreferrer">
        <span className={styles.badge}><Icon name="whatsapp" size={24} /></span>
        <span className={styles.barText}><b>{title}</b><small>{sub}</small></span>
      </a>
      {/* Many visitors, most Americans among them, do not use WhatsApp. */}
      <a className={styles.barForm} href={formHref} aria-label={form}>
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" d="M3.5 6h17v12h-17zM4 6.5l8 6.5 8-6.5" /></svg>
      </a>
      <button type="button" onClick={() => setClosed(true)} aria-label={close}><Icon name="close" size={18} /></button>
    </div>
  );
}
