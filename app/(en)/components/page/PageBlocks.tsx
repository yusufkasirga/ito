import Link from 'next/link';
import type { ReactNode } from 'react';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { PageArrow, pageStyles as s } from './PageShell';

export type Photo = { src: string; alt: string; caption?: string; position?: string };

export function PageHero({ eyebrow, title, lede, photo, children }: { eyebrow: string; title: ReactNode; lede?: ReactNode; photo?: Photo; children?: ReactNode }) {
  return (
    <section className={`${s.wrap} ${photo ? s.hero : s.heroPlain}`}>
      <div>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h1>{title}</h1>
        {lede && <p className={s.lede}>{lede}</p>}
        {children}
      </div>
      {photo && <EditorialPhoto className={s.heroPhoto} {...photo} sizes="(max-width: 860px) calc(100vw - 56px), (max-width: 1380px) 43vw, 560px" priority />}
    </section>
  );
}

export function PageCta({ title, text, href, action }: { title: ReactNode; text: string; href: string; action: string }) {
  return (
    <section className={s.cta}>
      <div className={`${s.wrap} ${s.ctaInner}`}>
        <div><h2>{title}</h2><p>{text}</p></div>
        <Link className={s.button} href={href}>{action}<PageArrow /></Link>
      </div>
    </section>
  );
}

export function ArrowLink({ href, children, hrefLang, className = s.textLink }: { href: string; children: ReactNode; hrefLang?: string; className?: string }) {
  return <Link className={className} href={href} hrefLang={hrefLang} prefetch={false}>{children}<PageArrow /></Link>;
}
