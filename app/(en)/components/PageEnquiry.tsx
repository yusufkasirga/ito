'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { usePathname } from 'next/navigation';
import { DEFAULT_LOCALE, liveLocales } from '@/lib/i18n/locales.mjs';
import { enquiry as englishEnquiry } from '@/lib/i18n/messages/en';
import type { EnquiryMessages, LeadFormMessages } from '@/lib/i18n/messages/types';
import LeadForm from './LeadForm';

// Pages that are not content pages, or that already carry their own enquiry form:
// the home page of every language among them.
const homes = liveLocales().map((language) => language.code).filter((code) => code !== DEFAULT_LOCALE).join('|');
const EXCLUDED = new RegExp(`^/(?:$|admin|preview|contact|clinic-quote-check|urgent-help|links|(?:${homes})/?$|de/links)`);

/**
 * Adds a short "ask ITO" enquiry section above the footer of every inner page.
 * It mounts after hydration, skips pages that already show the enquiry form,
 * and places itself before the page's last footer so it reads as part of the page.
 * The root document passes the language and, for every language but English, its text.
 */
export default function PageEnquiry({ locale = DEFAULT_LOCALE, messages }: {
  locale?: string;
  messages?: { enquiry: EnquiryMessages; leadForm: LeadFormMessages };
}) {
  const pathname = usePathname() ?? '/';
  const [host, setHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    if (EXCLUDED.test(pathname)) return;
    const section = document.createElement('section');
    section.className = 'ito-page-enquiry';
    section.id = 'ask-ito';
    section.setAttribute('aria-labelledby', 'ask-ito-title');
    // Wait a tick so the new route's content is in place before checking for a form.
    // A timer (not requestAnimationFrame) also runs in tabs that are not being painted.
    const timer = window.setTimeout(() => {
      if (document.querySelector('.lf-scope')) return;
      const footers = document.body.querySelectorAll('footer');
      const footer = footers[footers.length - 1];
      if (footer?.parentElement) footer.parentElement.insertBefore(section, footer);
      else document.body.appendChild(section);
      setHost(section);
    }, 0);
    return () => {
      window.clearTimeout(timer);
      section.remove();
      setHost(null);
    };
  }, [pathname]);

  if (!host) return null;
  const t = messages?.enquiry ?? englishEnquiry;
  return createPortal(
    <div className="ito-pe-wrap">
      <style>{`
        .ito-page-enquiry { background: #f4efe4; border-top: 1px solid #e0d8c8; padding: clamp(48px, 7vw, 88px) 20px; font-family: var(--font-inter), system-ui, sans-serif; color: #10243a; }
        .ito-pe-wrap { max-width: 1120px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(28px, 5vw, 72px); align-items: start; }
        .ito-pe-eyebrow { margin: 0 0 12px; font-size: 13px; letter-spacing: .12em; text-transform: uppercase; color: #006664; font-weight: 600; }
        .ito-pe-title { margin: 0 0 16px; font-family: var(--font-playfair), Georgia, serif; font-weight: 500; font-size: clamp(30px, 4vw, 44px); line-height: 1.1; letter-spacing: -.02em; }
        .ito-pe-lede { margin: 0 0 24px; font-size: 17px; line-height: 1.6; color: #40545b; }
        .ito-pe-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
        .ito-pe-points li { position: relative; padding-inline-start: 28px; font-size: 15px; line-height: 1.5; }
        .ito-pe-points li::before { content: ''; position: absolute; inset-inline-start: 0; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: #e4f3ed; border: 1px solid #517c70; }
        .ito-pe-points li::after { content: ''; position: absolute; inset-inline-start: 5px; top: 7px; width: 5px; height: 8px; border: solid #133939; border-width: 0 2px 2px 0; transform: rotate(45deg); }
        .ito-pe-form { background: #fffdf8; border: 1px solid #e0d8c8; border-radius: 16px; padding: clamp(20px, 3vw, 32px); }
        @media (max-width: 820px) { .ito-pe-wrap { grid-template-columns: 1fr; } }
      `}</style>
      <div>
        <p className="ito-pe-eyebrow">{t.eyebrow}</p>
        <h2 className="ito-pe-title" id="ask-ito-title">{t.title}</h2>
        <p className="ito-pe-lede">{t.lede}</p>
        <ul className="ito-pe-points">{t.points.map((point) => <li key={point}>{point}</li>)}</ul>
      </div>
      <div className="ito-pe-form">
        <LeadForm key={pathname} locale={locale} messages={messages?.leadForm} appearance="light"
          interestOptions={[{ value: 'Tourism', label: t.trip }, { value: 'Other', label: t.other }]} />
      </div>
    </div>,
    host,
  );
}
