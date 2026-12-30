import Link from 'next/link';
import type { Metadata } from 'next';
import PageShell, { PageArrow, pageStyles as s } from '@/app/(en)/components/page/PageShell';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'The ITO Standard — How We Choose, and What We Refuse',
  description: 'ITO’s client-paid private trip planning commitments: written scope, separate fees and practical provider criteria.',
  alternates: { canonical: `${SITE_URL}/standard` },
};

export default function StandardPage() {
  return (
    <PageShell>
      <article className={`${s.narrow} ${s.prose}`}>
        <p className={s.eyebrow}>How we work</p>
        <h1>The ITO Standard</h1>
        <p className={s.lede}>
          Trust is not something we ask for. It is something we put in writing — and let you hold us to.
        </p>
        <p className={s.small} style={{ marginTop: 10 }}>These commitments apply to our private trip planning service.</p>

        <EditorialPhoto className={s.prosePhoto} src="/images/home/galata-tower.jpg" alt="Galata Tower rising above the rooftops of Istanbul" caption="Galata, Istanbul" sizes="(max-width: 860px) calc(100vw - 56px), 760px" position="center 53%" priority />

        <ol className={s.principles}>
          <li>
            <h2>We are paid by you — and only you.</h2>
            <p>Our revenue is the fixed fee each client pays for the service level they choose. We do not accept commissions, referral payments or hidden margins from the hotels, guides, restaurants or others we recommend for private trips. No provider can pay us to appear in your plan. We explain the information considered and the questions that still need confirmation so you can assess the proposed options. Our health travel guides are general information. ITO does not accept clinic referrals or arrange medical care.</p>
          </li>
          <li>
            <h2>We explain options, limits and open questions.</h2>
            <p>Your written scope defines the planning work you commission. Within that work, we explain the relevant options, practical trade-offs and information still needed. You decide whether to proceed with a provider after considering their written information and terms.</p>
          </li>
          <li>
            <h2>We recommend providers by published criteria.</h2>
            <p>Relevant review questions include the provider&apos;s identity, applicable authorisations, communication arrangements, written costs and the provider&apos;s process for handling questions or concerns. The checks depend on the service and agreed scope; information that still needs confirmation should be identified. These criteria do not certify a provider or guarantee an outcome.</p>
          </li>
          <li>
            <h2>We agree the work and responsibilities in writing.</h2>
            <p>The proposal sets out the agreed work, the fixed fee for your service level, delivery and communication arrangements before paid work begins. Provider charges are separate. ITO provides private trip planning and coordination within the written scope.</p>
          </li>
          <li>
            <h2>Your privacy is handled like it matters.</h2>
            <p>Please leave medical records, identity documents and payment details out of your first enquiry. Share the broad purpose of your visit and the practical support you need. How enquiry details are handled is explained in our <Link href="/privacy" className={s.inline}>privacy policy</Link>.</p>
          </li>
        </ol>

        <h2>Why we publish this</h2>
        <p>
          Understanding who pays ITO, what the service covers and which decisions belong to you or your
          providers helps you assess the relationship before committing. Our <Link className={s.inline} href="/how-we-work">process and fee explanation</Link> describes how a written scope is agreed.
        </p>

        <div className={s.actions}>
          <Link className={s.button} href="/contact">Ask for scope and fees<PageArrow /></Link>
          <Link className={s.textLink} href="/about">About ITO<PageArrow /></Link>
          <Link className={s.textLink} href="/legal-notice">Legal notice<PageArrow /></Link>
        </div>
      </article>
    </PageShell>
  );
}
