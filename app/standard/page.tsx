import Link from 'next/link';
import type { Metadata } from 'next';
import SiteHeader from '@/app/components/SiteHeader';
import EditorialPhoto from '@/app/components/EditorialPhoto';
import photoStyles from '@/app/components/EditorialPhoto.module.css';
import { SITE_URL } from '@/lib/config';

export const metadata: Metadata = {
  title: 'The ITO Standard — How We Choose, and What We Refuse',
  description: 'ITO’s client-paid private trip planning commitments: written scope, separate fees and practical provider criteria.',
  alternates: { canonical: `${SITE_URL}/standard` },
};

const S: Record<string, React.CSSProperties> = {
  main: { fontFamily: "var(--font-inter), system-ui, sans-serif", background: '#fffaf1', minHeight: '100vh', color: '#3a4654' },
  wrap: { maxWidth: '760px', margin: '0 auto', padding: '48px 32px 80px' },
  h1: { fontFamily: "var(--font-playfair), serif", fontSize: 'clamp(30px,5vw,44px)', color: '#081f35', marginBottom: '10px' },
  lede: { fontSize: '17px', lineHeight: 1.8, color: '#3a4654', marginBottom: '8px' },
  meta: { fontSize: '13px', color: '#647889', marginBottom: '30px' },
  h2: { fontFamily: "var(--font-playfair), serif", fontSize: '22px', color: '#081f35', margin: '38px 0 12px' },
  p: { fontSize: '15.5px', lineHeight: 1.85, marginBottom: '16px' },
  num: { display: 'inline-block', fontFamily: "var(--font-playfair), serif", color: '#8a6d33', fontWeight: 700, marginRight: '10px' },
  card: { background: '#fff', border: '1px solid rgba(8,31,53,.1)', borderRadius: '14px', padding: '22px 24px', marginBottom: '14px' },
  cardTitle: { fontWeight: 700, color: '#081f35', fontSize: '15.5px', marginBottom: '6px' },
  back: { display: 'inline-block', color: '#8a6d33', fontWeight: 700, textDecoration: 'none', marginBottom: '28px', fontSize: '13px' },
  cta: { display: 'inline-block', marginTop: '20px', padding: '14px 28px', borderRadius: '999px', background: '#081f35', color: '#fffaf1', fontWeight: 700, fontSize: '14px', textDecoration: 'none' },
};

export default function StandardPage() {
  return (
    <main style={S.main}>
      <SiteHeader />
      <div style={S.wrap}>
        <Link href="/" style={S.back}>← Back to home</Link>
        <h1 style={S.h1}>The ITO Standard</h1>
        <p style={S.lede}>
          Trust is not something we ask for. It is something we put in writing — and let you hold us to.
        </p>
        <p style={S.meta}>These commitments apply to our private trip planning service.</p>

        <EditorialPhoto className={photoStyles.band} src="/images/home/galata-tower.jpg" alt="Galata Tower rising above the rooftops of Istanbul" caption="Galata, Istanbul" sizes="(max-width: 760px) calc(100vw - 64px), 696px" priority />

        <div style={S.card}>
          <div style={S.cardTitle}><span style={S.num}>1</span>We are paid by you — and only you.</div>
          <p style={{ ...S.p, marginBottom: 0 }}>
            Our revenue is our clients&apos; advisory fee. We do not accept commissions, referral payments or
            hidden margins from the hotels, guides, restaurants or others we recommend for private trips.
            No provider can pay us to appear in your plan. We explain the information considered and the
            questions that still need confirmation so you can assess the proposed options. Our health travel guides are general information. ITO does not accept clinic referrals or arrange medical care.
          </p>
        </div>

        <div style={S.card}>
          <div style={S.cardTitle}><span style={S.num}>2</span>We explain options, limits and open questions.</div>
          <p style={{ ...S.p, marginBottom: 0 }}>
            Your written scope defines the planning work you commission. Within that work, we explain the
            relevant options, practical trade-offs and information still needed. You decide whether to
            proceed with a provider after considering their written information and terms.
          </p>
        </div>

        <div style={S.card}>
          <div style={S.cardTitle}><span style={S.num}>3</span>We recommend providers by published criteria.</div>
          <p style={{ ...S.p, marginBottom: 0 }}>
            Relevant review questions include the provider&apos;s identity, applicable authorisations,
            communication arrangements, written costs and the provider&apos;s process for handling questions
            or concerns. The checks depend on the service and agreed scope; information that still needs
            confirmation should be identified. These criteria do not certify a provider or guarantee an outcome.
          </p>
        </div>

        <div style={S.card}>
          <div style={S.cardTitle}><span style={S.num}>4</span>We agree the work and responsibilities in writing.</div>
          <p style={{ ...S.p, marginBottom: 0 }}>
            The proposal sets out the agreed work, service fee, delivery and communication arrangements
            before paid work begins. Provider charges are separate. ITO provides private trip planning and
            coordination within the written scope.
          </p>
        </div>

        <div style={S.card}>
          <div style={S.cardTitle}><span style={S.num}>5</span>Your privacy is handled like it matters.</div>
          <p style={{ ...S.p, marginBottom: 0 }}>
            Please leave medical records, identity documents and payment details out of your first enquiry.
            Share the broad purpose of your visit and the practical support you need. How enquiry details
            are handled is explained in our <Link href="/privacy" style={{ color: '#8a6d33', fontWeight: 600 }}>privacy policy</Link>.
          </p>
        </div>

        <h2 style={S.h2}>Why we publish this</h2>
        <p style={S.p}>
          Understanding who pays ITO, what the service covers and which decisions belong to you or your
          providers helps you assess the relationship before committing. Our <Link href="/how-we-work" style={{ color: '#8a6d33', fontWeight: 600 }}>process and fee explanation</Link> describes how a written scope is agreed.
        </p>

        <Link href="/contact" style={S.cta}>Ask for scope and fees</Link>

        <p style={{ ...S.p, marginTop: '34px', fontSize: '13px', color: '#647889' }}>
          See also: <Link href="/about" style={{ color: '#8a6d33', fontWeight: 600 }}>About us</Link> ·{' '}
          <Link href="/services" style={{ color: '#8a6d33', fontWeight: 600 }}>Services</Link> ·{' '}
          <Link href="/legal-notice" style={{ color: '#8a6d33', fontWeight: 600 }}>Legal Notice</Link>
        </p>
      </div>
    </main>
  );
}
