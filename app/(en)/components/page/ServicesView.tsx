import Link from 'next/link';
import type { ReactNode } from 'react';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import PageShell, { PageArrow, pageStyles as s, type PageLocale } from './PageShell';
import { PageCta, PageHero, type Photo } from './PageBlocks';

export type ServicesCopy = {
  eyebrow: string;
  title: ReactNode;
  lede: string;
  heroPhoto: Photo;
  services: {
    title: string;
    text: string;
    photo: Photo;
    href: string;
    action: string;
    hrefLang?: string;
    linksLabel: string;
    links: { label: string; href: string; hrefLang?: string }[];
  }[];
  cta: { title: ReactNode; text: string; href: string; action: string };
};

export default function ServicesView({ locale, copy }: { locale: PageLocale; copy: ServicesCopy }) {
  return (
    <PageShell locale={locale}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} photo={copy.heroPhoto} />
      <ol className={`${s.wrap} ${s.rows}`}>
        {copy.services.map((service) => (
          <li className={s.row} key={service.title}>
            <div className={s.rowCopy}>
              <h2>{service.title}</h2>
              <p>{service.text}</p>
              <ul className={s.linkList} aria-label={service.linksLabel}>
                {service.links.map((link) => <li key={link.label}><Link href={link.href} hrefLang={link.hrefLang} prefetch={false}>{link.label}</Link></li>)}
              </ul>
              <div className={s.actions}>
                <Link className={s.button} href={service.href} hrefLang={service.hrefLang}>{service.action}<PageArrow /></Link>
              </div>
            </div>
            <EditorialPhoto className={s.rowPhoto} {...service.photo} sizes="(max-width: 860px) calc(100vw - 56px), (max-width: 1380px) 43vw, 560px" />
          </li>
        ))}
      </ol>
      <PageCta {...copy.cta} />
    </PageShell>
  );
}
