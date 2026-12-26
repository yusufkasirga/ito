import Link from 'next/link';
import type { Metadata } from 'next';
import PageShell, { PageArrow, pageStyles as s } from '@/app/(en)/components/page/PageShell';

export const metadata: Metadata = {
  title: 'Page Not Found — Itinerary of Türkiye',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <PageShell>
      <section className={`${s.wrap} ${s.lost}`}>
        <p className={s.eyebrow}>Page not found · 404</p>
        <h1>This road does not <em>lead anywhere.</em></h1>
        <p className={s.lede}>The page you are looking for has moved or never existed. The guides and the home page are a good place to pick the route back up.</p>
        <div className={s.actions}>
          <Link className={s.button} href="/">Back to home<PageArrow /></Link>
          <Link className={s.textLink} href="/blog">Browse the guides<PageArrow /></Link>
          <Link className={s.textLink} href="/all-turkiye-destinations">See all destinations<PageArrow /></Link>
        </div>
      </section>
    </PageShell>
  );
}
