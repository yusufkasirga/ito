import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { PageArrow, pageStyles as s } from './PageShell';

export type Photo = { src: string; alt: string; caption?: string; position?: string };

/** The opening of a page: a full-width photograph under the title, or a night band when the page has none. */
export function PageHero({ eyebrow, title, lede, photo, children }: { eyebrow: string; title: ReactNode; lede?: ReactNode; photo?: Photo; children?: ReactNode }) {
  return (
    <section className={`${s.open} ${photo ? '' : s.openPlain}`}>
      {photo && <Image src={photo.src} alt={photo.alt} fill priority sizes="100vw" style={photo.position ? { objectPosition: photo.position } : undefined} />}
      {photo && <div className={s.openShade} />}
      <div className={`${s.wrap} ${s.openInner}`}>
        <div>
          <p className={s.eyebrow}>{eyebrow}</p>
          <h1>{title}</h1>
        </div>
        <div className={s.openFoot}>
          {lede && <p className={s.lede}>{lede}</p>}
          {children}
          {photo?.caption && <p className={s.openCaption}>{photo.caption}</p>}
        </div>
      </div>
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
