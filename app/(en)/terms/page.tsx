import Shell from '@/app/(en)/preview/Shell';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Terms of Service — Itinerary of Türkiye',
  description: 'Terms of service for Itinerary of Türkiye: the scope of our advisory role, informational content, liability and governing law.',
  alternates: getStaticPageAlternates('/terms'),
};

const S: Record<string, React.CSSProperties> = {
  main: { fontFamily: "var(--font-inter), system-ui, sans-serif", background: 'var(--ito-paper)', minHeight: '100vh', color: '#3a4654' },
  wrap: { maxWidth: '760px', margin: '0 auto', padding: '140px 32px 96px' },
  h1: { fontFamily: 'var(--display)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, fontSize: 'clamp(40px,6vw,76px)', color: '#081f35', marginBottom: '10px' },
  meta: { fontSize: '13px', color: '#455c64', marginBottom: '36px' },
  h2: { fontFamily: 'var(--display)', fontWeight: 600, letterSpacing: '-0.02em', fontSize: '24px', color: '#081f35', margin: '34px 0 12px' },
  p: { fontSize: '15.5px', lineHeight: 1.85, marginBottom: '16px' },
  back: { display: 'inline-flex', alignItems: 'center', minHeight: '44px', color: '#8a6d33', fontWeight: 700, textDecoration: 'none', marginBottom: '15px', fontSize: '14px' },
};

export default function TermsPage() {
  return (
    <Shell live><div style={S.main}>
      <div style={S.wrap}>
        <Link href="/" style={S.back}>← Back to home</Link>
        <h1 style={S.h1}>Terms of Service</h1>
        <p style={S.meta}>Last updated: 30 December 2026</p>
        <EditorialPhoto className={photoStyles.band} src="/images/dest/datca.jpg" alt="" sizes="(max-width: 920px) calc(100vw - 56px), 820px" position="center 58%" />

        <h2 style={S.h2}>1. Who we are</h2>
        <p style={S.p}>Itinerary of Türkiye (Yenibosna Tax Office, Tax No. 76003842, Istanbul, Türkiye) publishes guides for visitors to Türkiye and offers paid planning and coordination for private trips. We agree the scope and the fixed fee for the service level you choose in writing.</p>

        <h2 style={S.h2}>2. Health guides</h2>
        <p style={S.p}>The health guides give general information to help you prepare questions for a healthcare professional. Discuss medical advice, diagnosis, treatment and individual care decisions directly with your chosen licensed healthcare professional.</p>

        <h2 style={S.h2}>3. Informational content</h2>
        <p style={S.p}>Content on this website — including blog articles and indicative price ranges — is general information, not an offer, quotation or guarantee. Prices, availability and outcomes vary by individual case and provider.</p>

        <h2 style={S.h2}>4. No online booking or payment</h2>
        <p style={S.p}>This website does not process bookings or payments. Any engagement of our services is agreed separately and in writing.</p>

        <h2 style={S.h2}>5. Liability</h2>
        <p style={S.p}>To the extent permitted by applicable law, we are not liable for services rendered by third-party providers (including clinics, physicians, hotels, transport and tour providers), nor for indirect or consequential losses. Nothing in these terms limits liability that cannot be limited by law.</p>

        <h2 style={S.h2}>6. Intellectual property</h2>
        <p style={S.p}>The content and branding on this website belong to Itinerary of Türkiye or its licensors and may not be reused without permission.</p>

        <h2 style={S.h2}>7. Governing law and disputes</h2>
        <p style={S.p}>These terms are governed by the laws of the Republic of Türkiye, and the courts of Istanbul have jurisdiction, without prejudice to any mandatory consumer protections that apply in your country of residence.</p>

        <h2 style={S.h2}>8. Contact</h2>
        <p style={S.p}>For any questions about these terms, contact us through the contact section of itineraryofturkiye.com.</p>
        <p style={{...S.p, marginTop:'34px', fontSize:'13px', color:'#455c64'}}>See also: <Link href="/privacy" style={{color:'#8a6d33',fontWeight:600}}>Privacy Policy</Link> · <Link href="/legal-notice" style={{color:'#8a6d33',fontWeight:600}}>Legal Notice</Link></p>
      </div>
    </div></Shell>
  );
}
