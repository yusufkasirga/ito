import type { ReactNode } from 'react';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import PageShell, { pageStyles as s, type PageLocale } from './PageShell';
import { ArrowLink, PageCta, PageHero, type Photo } from './PageBlocks';

export type AboutCopy = {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  heroPhoto: Photo;
  paragraphs: ReactNode[];
  sidePhoto: Photo;
  offerEyebrow: string;
  offerTitle: ReactNode;
  offers: { title: string; text: string; href: string; action: string; hrefLang?: string }[];
  company?: { eyebrow: string; title: ReactNode; paragraphs: ReactNode[] };
  cta: { title: ReactNode; text: string; href: string; action: string };
};

export default function AboutView({ locale, copy }: { locale: PageLocale; copy: AboutCopy }) {
  return (
    <PageShell locale={locale}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} photo={copy.heroPhoto} />

      <section className={`${s.wrap} ${s.section}`}>
        <div className={s.split}>
          <div className={s.copy}>{copy.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          <EditorialPhoto className={s.splitPhoto} {...copy.sidePhoto} sizes="(max-width: 860px) calc(100vw - 56px), 42vw" />
        </div>
      </section>

      <section className={`${s.wrap} ${s.section}`} aria-labelledby="about-offer-title">
        <header className={s.sectionHead}>
          <div><p className={s.eyebrow}>{copy.offerEyebrow}</p><h2 id="about-offer-title">{copy.offerTitle}</h2></div>
        </header>
        <ul className={s.columns}>
          {copy.offers.map((offer) => (
            <li key={offer.title}>
              <h3>{offer.title}</h3>
              <p>{offer.text}</p>
              <ArrowLink href={offer.href} hrefLang={offer.hrefLang}>{offer.action}</ArrowLink>
            </li>
          ))}
        </ul>
      </section>

      {copy.company && (
        <section className={`${s.wrap} ${s.section}`} aria-labelledby="about-company-title">
          <div className={s.split}>
            <div><p className={s.eyebrow}>{copy.company.eyebrow}</p><h2 id="about-company-title" style={{ marginTop: 7 }}>{copy.company.title}</h2></div>
            <div className={s.copy}>{copy.company.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
          </div>
        </section>
      )}

      <PageCta {...copy.cta} />
    </PageShell>
  );
}
