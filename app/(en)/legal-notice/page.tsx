import Shell from '@/app/(en)/preview/Shell';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL, WHATSAPP_E164_NUMBER } from '@/lib/config';

export const metadata: Metadata = {
  title: 'Legal Notice & Company Details — Itinerary of Türkiye',
  description: 'Company identity and contact details for Itinerary of Türkiye: registered details, tax number, email and phone.',
  alternates: { canonical: `${SITE_URL}/legal-notice`, languages: { en: `${SITE_URL}/legal-notice`, de: `${SITE_URL}/de/impressum` } },
};

const S: Record<string, React.CSSProperties> = {
  main: { fontFamily: "var(--font-inter), system-ui, sans-serif", background: 'var(--ito-paper)', minHeight: '100vh', color: '#3a4654' },
  wrap: { maxWidth: '760px', margin: '0 auto', padding: '140px 32px 96px' },
  h1: { fontFamily: 'var(--display)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, fontSize: 'clamp(40px,6vw,76px)', color: '#081f35', marginBottom: '10px' },
  meta: { fontSize: '13px', color: '#455c64', marginBottom: '14px' },
  note: { fontSize: '12.5px', color: '#455c64', background: 'rgba(201,169,106,.1)', border: '1px solid rgba(201,169,106,.25)', borderRadius: '12px', padding: '12px 16px', marginBottom: '30px', lineHeight: 1.6 },
  h2: { fontFamily: 'var(--display)', fontWeight: 600, letterSpacing: '-0.02em', fontSize: '24px', color: '#081f35', margin: '34px 0 12px' },
  p: { fontSize: '15.5px', lineHeight: 1.85, marginBottom: '16px' },
  dl: { fontSize: '15.5px', lineHeight: 1.9, marginBottom: '16px' },
  back: { display: 'inline-flex', alignItems: 'center', minHeight: '44px', color: '#8a6d33', fontWeight: 700, textDecoration: 'none', marginBottom: '15px', fontSize: '14px' },
  a: { color: '#8a6d33', fontWeight: 600 },
};

export default function LegalNoticePage() {
  const raw = WHATSAPP_E164_NUMBER || '+905539981836';
  const tel = raw.replace(/\s/g, '');
  // Görüntüde okunur biçim: +90 5XX XXX XX XX
  const d = tel.replace(/\D/g, '');
  const phone = d.length === 12
    ? `+${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 8)} ${d.slice(8, 10)} ${d.slice(10)}`
    : tel;

  return (
    <Shell live><div style={S.main}>
      <div style={S.wrap}>
        <Link href="/" style={S.back}>← Back to home</Link>
        <h1 style={S.h1}>Legal Notice</h1>
        <p style={S.meta}>Company details · Last updated: 21 July 2026</p>
        <EditorialPhoto className={photoStyles.band} src="/images/dest/ankara.jpg" alt="" sizes="(max-width: 920px) calc(100vw - 56px), 820px" position="center 57%" />
        <p style={S.note}>
          Itinerary of Türkiye is an advisory business based in Türkiye. These company details are published for
          transparency and to meet provider-identification requirements in the markets we serve.
        </p>

        <h2 style={S.h2}>Provider</h2>
        <div style={S.dl}>
          <strong>Itinerary of Türkiye</strong><br />
          Tax office (Vergi Dairesi): Yenibosna<br />
          Tax number (Vergi No): 76003842<br />
          Registered location: Istanbul, Türkiye
        </div>

        <h2 style={S.h2}>Contact</h2>
        <div style={S.dl}>
          Email: <a href="mailto:itineraryofturkiye@gmail.com" style={S.a}>itineraryofturkiye@gmail.com</a><br />
          Phone / WhatsApp: <a href={`tel:${tel}`} style={S.a}>{phone}</a>
        </div>
        <p style={S.p}>
          Please keep health information, medical reports, photos, identity and payment documents out of your first
          message. See our <Link href="/privacy" style={S.a}>Privacy Policy</Link> for details.
        </p>

        <h2 style={S.h2}>Nature of our service</h2>
        <p style={S.p}>
          Itinerary of Türkiye offers planning and coordination for private travel. Our
          {' '}<Link href="/services/medical-tourism" style={S.a}>health travel guides</Link> give general information
          to help you prepare questions for a healthcare professional. Consult a licensed healthcare professional about your care.
        </p>

        <h2 style={S.h2}>Responsibility for content</h2>
        <p style={S.p}>
          Itinerary of Türkiye is responsible for the content of this website at the contact details above.
        </p>

        <h2 style={S.h2}>Accuracy</h2>
        <p style={S.p}>
          Content is prepared with care, but we cannot guarantee that it is accurate, complete or current.
          Prices, procedures, travel and entry requirements are indicative at the time of publication and may change.
        </p>

        <h2 style={S.h2}>External links</h2>
        <p style={S.p}>
          This website links to third-party websites whose content we do not control. Responsibility for those
          pages rests with their respective providers.
        </p>

        <h2 style={S.h2}>Copyright</h2>
        <p style={S.p}>
          Content and works published on this website are protected by copyright. Reproduction, adaptation and
          distribution beyond what is permitted by law require our written consent.
        </p>

        <p style={{ ...S.p, marginTop: '34px', fontSize: '13px', color: '#455c64' }}>
          See also: <Link href="/privacy" style={S.a}>Privacy Policy</Link> ·{' '}
          <Link href="/terms" style={S.a}>Terms of Service</Link> ·{' '}
          <Link href="/de/impressum" style={S.a}>Deutsche Fassung (Impressum)</Link>
        </p>
      </div>
    </div></Shell>
  );
}
