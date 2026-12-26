import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import type { Metadata } from 'next';
import PageShell, { pageStyles as s } from '@/app/(en)/components/page/PageShell';

export const metadata: Metadata = {
  title: 'Editorial & Review Policy — Itinerary of Türkiye',
  description: 'How Itinerary of Türkiye researches, reviews, updates and corrects its travel and medical travel guidance.',
  alternates: { canonical: 'https://itineraryofturkiye.com/editorial-policy' },
};

export default function EditorialPolicyPage() {
  return (
    <PageShell>
      <article className={`${s.narrow} ${s.prose}`}>
        <p className={s.eyebrow}>Trust &amp; transparency</p>
        <h1>Editorial &amp; review policy</h1>
        <p className={s.lede}>
          We publish practical guidance for international visitors planning travel, medical travel and private experiences in Türkiye. Our goal is to make every article useful, clear and honest about what may change.
        </p>
        <EditorialPhoto className={s.prosePhoto} src="/images/home/galata-tower.jpg" alt="" sizes="(max-width: 860px) calc(100vw - 56px), 760px" position="center 53%" />

        <h2>How we research</h2>
        <p>We combine first-hand local knowledge with information from official authorities, transport operators, destination organisations and other primary sources. When an article includes schedules, prices, legal requirements or health-related information, we aim to link to the source used.</p>

        <h2>Publication and updates</h2>
        <p>Articles show their publication date and, when the content changes materially, a separate updated date. Time-sensitive details can change without notice, so readers should confirm them with the linked official provider before making a booking or travel decision.</p>

        <h2>Medical travel content</h2>
        <p>Our medical travel pages are general information, not medical advice, diagnosis or a treatment recommendation. Individual suitability, risks, outcomes and prices must be assessed by an appropriately qualified treating professional. We do not guarantee clinical outcomes.</p>

        <h2>Commercial independence</h2>
        <p>ITO offers independent private trip planning. Health travel articles are published as general information. Where our own services are relevant, we identify that relationship clearly rather than presenting promotional claims as independent facts.</p>

        <h2>Corrections</h2>
        <p>If you find an error or outdated detail, email <a href="mailto:itineraryofturkiye@gmail.com">itineraryofturkiye@gmail.com</a>. We review correction requests against primary sources and update material errors as quickly as practical.</p>

        <p className={s.footnote}>Last updated 28 November 2026</p>
      </article>
    </PageShell>
  );
}
