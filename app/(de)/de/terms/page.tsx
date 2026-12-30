import Shell from '@/app/(en)/preview/Shell';
import Link from 'next/link';
import type { Metadata } from 'next';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Nutzungsbedingungen — Itinerary of Türkiye',
  description: 'Nutzungsbedingungen von Itinerary of Türkiye: Umfang unserer Beratungsrolle, Informationsinhalte, Haftung und anwendbares Recht.',
  alternates: getStaticPageAlternates('/de/terms'),
};

const S: Record<string, React.CSSProperties> = {
  main: { fontFamily: "var(--font-inter), system-ui, sans-serif", background: 'var(--ito-paper)', minHeight: '100vh', color: '#3a4654' },
  wrap: { maxWidth: '760px', margin: '0 auto', padding: '150px 32px 96px' },
  h1: { fontFamily: 'var(--display)', fontWeight: 600, letterSpacing: '-0.045em', lineHeight: 1, fontSize: 'clamp(40px,6vw,76px)', color: '#081f35', marginBottom: '10px' },
  meta: { fontSize: '13px', color: '#455c64', marginBottom: '14px' },
  note: { fontSize: '12.5px', color: '#455c64', background: 'rgba(201,169,106,.1)', border: '1px solid rgba(201,169,106,.25)', borderRadius: '12px', padding: '12px 16px', marginBottom: '30px', lineHeight: 1.6 },
  h2: { fontFamily: 'var(--display)', fontWeight: 600, letterSpacing: '-0.02em', fontSize: '24px', color: '#081f35', margin: '34px 0 12px' },
  p: { fontSize: '15.5px', lineHeight: 1.85, marginBottom: '16px' },
  back: { display: 'inline-flex', alignItems: 'center', minHeight: '44px', color: '#8a6d33', fontWeight: 700, textDecoration: 'none', marginBottom: '15px', fontSize: '14px' },
};

export default function TermsPageDe() {
  return (
    <Shell live locale="de"><div lang="de" style={S.main}>
      <div style={S.wrap}>
        <Link href="/de" style={S.back}>← Zur Startseite</Link>
        <h1 style={S.h1}>Nutzungsbedingungen</h1>
        <p style={S.meta}>Zuletzt aktualisiert: 30. Dezember 2026</p>
        <p style={S.note}>Diese Übersetzung dient Ihrer Information. Rechtlich maßgeblich ist die <Link href="/terms" style={{color:'#8a6d33'}}>englische Fassung</Link>.</p>

        <EditorialPhoto
          src="/images/dest/ayvalik.jpg"
          alt=""
          sizes="(max-width: 760px) calc(100vw - 64px), 696px"
          className={photoStyles.band}
        />
        <h2 style={S.h2}>1. Wer wir sind</h2>
        <p style={S.p}>Itinerary of Türkiye (Finanzamt Yenibosna, Steuernr. 76003842, Istanbul, Türkei) veröffentlicht Reiseratgeber und bietet kostenpflichtige Planung und Koordination für private Reisen an. Den Leistungsumfang und das feste Honorar für die gewählte Leistungsstufe vereinbaren wir schriftlich.</p>

        <h2 style={S.h2}>2. Ratgeber zu Gesundheitsreisen</h2>
        <p style={S.p}>Die Ratgeber vermitteln allgemeine Informationen, mit denen Sie Fragen für Ihr Behandlungsteam vorbereiten können. Fragen zur Beratung, Diagnose, Behandlung und individuellen Betreuung besprechen Sie direkt mit zugelassenen medizinischen Fachkräften Ihrer Wahl.</p>

        <h2 style={S.h2}>3. Informationsinhalte</h2>
        <p style={S.p}>Inhalte dieser Website — einschließlich Blogartikeln und unverbindlicher Preisspannen — sind allgemeine Informationen und kein Angebot, kein Kostenvoranschlag und keine Garantie. Preise, Verfügbarkeit und Ergebnisse variieren je nach Einzelfall und Anbieter.</p>

        <h2 style={S.h2}>4. Keine Online-Buchung oder -Zahlung</h2>
        <p style={S.p}>Diese Website wickelt keine Buchungen oder Zahlungen ab. Eine Beauftragung unserer Leistungen wird gesondert und schriftlich vereinbart.</p>

        <h2 style={S.h2}>5. Haftung</h2>
        <p style={S.p}>Soweit gesetzlich zulässig, haften wir nicht für Leistungen von Drittanbietern (einschließlich Kliniken, Ärzten, Hotels, Transport- und Touranbietern) sowie nicht für mittelbare Schäden oder Folgeschäden. Gesetzlich nicht beschränkbare Haftung bleibt unberührt.</p>

        <h2 style={S.h2}>6. Geistiges Eigentum</h2>
        <p style={S.p}>Inhalte und Markenzeichen dieser Website gehören Itinerary of Türkiye oder seinen Lizenzgebern und dürfen ohne Genehmigung nicht weiterverwendet werden.</p>

        <h2 style={S.h2}>7. Anwendbares Recht und Gerichtsstand</h2>
        <p style={S.p}>Es gilt das Recht der Republik Türkei; Gerichtsstand ist Istanbul — zwingende Verbraucherschutzrechte Ihres Wohnsitzlandes bleiben unberührt.</p>

        <h2 style={S.h2}>8. Kontakt</h2>
        <p style={S.p}>Bei Fragen zu diesen Bedingungen kontaktieren Sie uns über den Kontaktbereich von itineraryofturkiye.com.</p>
        <p style={{...S.p, marginTop:'34px', fontSize:'13px', color:'#455c64'}}>Weitere Angaben: <Link href="/de/privacy" style={{color:'#8a6d33',fontWeight:600}}>Datenschutz</Link> · <Link href="/de/impressum" style={{color:'#8a6d33',fontWeight:600}}>Impressum</Link></p>
      </div>
    </div></Shell>
  );
}
