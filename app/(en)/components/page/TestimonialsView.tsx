import type { ReactNode } from 'react';
import PageShell, { pageStyles as s, type PageLocale } from './PageShell';
import { PageCta, PageHero } from './PageBlocks';

export type TestimonialsCopy = {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  listLabel: string;
  quotes: { name: string; context: string; text: string }[];
  cta: { title: ReactNode; text: string; href: string; action: string };
};

export default function TestimonialsView({ locale, copy }: { locale: PageLocale; copy: TestimonialsCopy }) {
  return (
    <PageShell locale={locale}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <ul className={`${s.wrap} ${s.quotes}`} aria-label={copy.listLabel}>
        {copy.quotes.map((quote) => (
          <li key={quote.name}>
            <p className={s.quoteBy}><strong>{quote.name}</strong><span>{quote.context}</span></p>
            <blockquote>{quote.text}</blockquote>
          </li>
        ))}
      </ul>
      <PageCta {...copy.cta} />
    </PageShell>
  );
}
