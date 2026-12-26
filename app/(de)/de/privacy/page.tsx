import Shell from '@/app/(en)/preview/Shell';
import Link from 'next/link';
import type { Metadata } from 'next';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Datenschutzerklärung — Itinerary of Türkiye',
  description: 'Wie Itinerary of Türkiye Anfrageformulare, private Anfragedaten sowie E-Mail- und WhatsApp-Kontakte verarbeitet und welche Rechte Sie nach DSGVO und KVKK haben.',
  alternates: getStaticPageAlternates('/de/privacy'),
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

export default function PrivacyPageDe() {
  return (
    <Shell live locale="de"><div lang="de" style={S.main}>
      <div style={S.wrap}>
        <Link href="/de" style={S.back}>← Zur Startseite</Link>
        <h1 style={S.h1}>Datenschutzerklärung</h1>
        <p style={S.meta}>Zuletzt aktualisiert: 18. Dezember 2026</p>
        <p style={S.note}>Diese Übersetzung dient Ihrer Information. Rechtlich maßgeblich ist die <Link href="/privacy" style={{color:'#8a6d33'}}>englische Fassung</Link>.</p>

        <EditorialPhoto
          src="/images/dest/istanbul.jpg"
          alt=""
          sizes="(max-width: 760px) calc(100vw - 64px), 696px"
          className={photoStyles.band}
        />
        <h2 style={S.h2}>Wer wir sind</h2>
        <p style={S.p}>Itinerary of Türkiye (Finanzamt Yenibosna, Steuernr. 76003842, Istanbul, Türkei) („wir“) betreibt itineraryofturkiye.com. Wir sind Verantwortliche für die unten beschriebene Verarbeitung. Sie erreichen uns über den Kontaktbereich unserer Website.</p>

        <h2 style={S.h2}>Anfrageformulare</h2>
        <p style={S.p}>Sie können ohne Benutzerkonto eine private Reiseplanung anfragen oder eine allgemeine Frage stellen. Wenn Sie das Formular absenden, erfassen wir Ihren Namen, Ihr Land (falls angegeben), Ihre E-Mail-Adresse und/oder Telefonnummer, die Anfragekategorie und Ihren bevorzugten Kontaktweg. Bei einer Reiseanfrage erhalten wir Ihren Reisezeitraum und die Angaben, die Sie zu Ihrer Gruppe, Ihren Reisezielen und Interessen, der gewählten Beispielroute und der gewünschten Unterstützung machen, sowie Ihre Anmerkung. Bei einer allgemeinen Anfrage erhalten wir den Text Ihrer Frage. Wir erhalten außerdem die Sprache des Formulars und die Seite, von der aus Sie es absenden. Wir verwenden diese Angaben, um Ihnen zu antworten und die gewünschten nächsten Schritte zu besprechen.</p>
        <p style={S.p}>Anfragedaten, ihr Bearbeitungsstatus und interne Teamnotizen werden in einem privaten Vercel-Blob-Speicher abgelegt. Berechtigte Teammitglieder können diese Daten in einem passwortgeschützten Verwaltungsbereich einsehen und bearbeiten. Nach dem Speichern einer Anfrage sendet die Website sie über Web3Forms per E-Mail an unser Team-Postfach, damit wir Ihnen direkt antworten können. Diese E-Mail enthält die Angaben, die Sie im Formular gemacht haben.</p>

        <h2 style={S.h2}>Verwaltung und Sicherheit</h2>
        <p style={S.p}>Der Verwaltungsbereich verwendet ein notwendiges Anmelde-Cookie mit einer Gültigkeit von bis zu acht Stunden. Es ist als HttpOnly gekennzeichnet, sodass Browser-Skripte es nicht auslesen können, und enthält keine Anfragedaten. Dieses Cookie dient dem Zugang des Teams, nicht einem Besucherkonto. Zur Begrenzung missbräuchlicher Anfragen und Anmeldeversuche verwendet die Anwendung Kennungen für die Anfrageratenbegrenzung. Wird dafür eine IP-Adresse verwendet, speichern wir zu diesem Zweck nur einen mit einem geheimen Schlüssel gebildeten Hashwert; die ursprüngliche IP-Adresse wird nicht im Anfragedatensatz gespeichert.</p>

        <h2 style={S.h2}>Kontakt über WhatsApp</h2>
        <p style={S.p}>Wenn Sie uns über WhatsApp (Meta Platforms Ireland Ltd.) schreiben, übermittelt WhatsApp Ihre Nachricht gemäß den eigenen Bedingungen und Datenschutzrichtlinien. Wir verwenden den mitgeteilten Namen, die Telefonnummer und den Nachrichteninhalt, um Ihnen zu antworten und die gewünschten nächsten Schritte zu besprechen. Soweit die DSGVO gilt, sind die Rechtsgrundlagen die von Ihnen angefragten vorvertraglichen Maßnahmen (Art. 6 Abs. 1 lit. b) und unser berechtigtes Interesse an der Beantwortung von Anfragen (Art. 6 Abs. 1 lit. f).</p>

        <h2 style={S.h2}>Bitte keine sensiblen Daten senden</h2>
        <p style={S.p}>Nutzen Sie das Formular für Planungs- und Kontaktdaten. Geben Sie im Formular, in der Website-Suche und in ersten Nachrichten keine Gesundheitsinformationen, Arztberichte, Fotos, Passdokumente oder Zahlungsdaten an.</p>

        <h2 style={S.h2}>Dienstleister</h2>
        <p style={S.p}>Vercel hostet diese Website und stellt den privaten Speicher für Anfragedaten bereit. Hosting-Protokolle können Anfragedaten wie IP-Adresse, Browserinformationen und URL enthalten, die für Sicherheit und Auslieferung verarbeitet werden können. Web3Forms stellt unserem Team die E-Mail mit der Anfrage zu, und unser E-Mail-Anbieter speichert sie in unserem Postfach. Weitere Angaben finden Sie in der <a href="https://vercel.com/docs/vercel-blob/using-blob-sdk" style={{color:'#8a6d33'}}>Speicherdokumentation von Vercel</a> und den <a href="https://docs.web3forms.com/getting-started/faq" style={{color:'#8a6d33'}}>Datenschutzinformationen von Web3Forms</a>.</p>

        <h2 style={S.h2}>Website-Analyse</h2>
        <p style={S.p}>Wenn Vercel Web Analytics aktiviert ist, messen wir damit Seitenaufrufe, Formularübermittlungen und Klicks auf WhatsApp-Links. Die Ereignisdaten können den Seitenpfad, die Sprache und die Position des angeklickten Links auf der Seite enthalten. Formularwerte und Nachrichten sind darin nicht enthalten. Um echte Leser von automatisiertem Verkehr zu unterscheiden, erfasst die Website außerdem einmal pro Browser-Tab, ob ein Besuch Scrollen oder eine andere Interaktion enthielt und einige Sekunden dauerte; dafür wird der Sitzungsspeicher Ihres Browsers genutzt, kein Cookie, und es werden keine personenbezogenen Daten übermittelt. Die Website entfernt den Suchbegriff aus der Seiten-URL in den Analyseereignissen. Der Begriff bleibt Teil der Seitenanfrage und kann daher in Hosting-Protokollen erscheinen. Weitere Angaben finden Sie in den <a href="https://vercel.com/docs/analytics/privacy-policy" style={{color:'#8a6d33'}}>Datenschutzinformationen zu Vercel Web Analytics</a>.</p>

        <p style={S.p}>Außerdem verwenden wir Google Tag Manager und Google Analytics (Google Ireland Ltd. / Google LLC), um zu verstehen, wie Besucher die Website finden und nutzen. Google Analytics kann eigene Cookies setzen und erhält Informationen wie die Seitenadresse (einschließlich eines Suchbegriffs in den Reiseführern), die verweisende Seite, den ungefähren Standort, Geräte- und Browserangaben sowie die oben beschriebenen Ereignisse zu Formularübermittlungen und WhatsApp-Klicks. Formularwerte und Nachrichten werden nicht übermittelt. Für Besucher aus dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich und der Schweiz sind Analyse- und Werbespeicherung standardmäßig deaktiviert, sodass Google nur cookielose Signale erhält. Der Verwaltungsbereich lädt diese Tags nicht. Siehe <a href="https://policies.google.com/technologies/partner-sites?hl=de" style={{color:'#8a6d33'}}>wie Google Daten von Websites verwendet, die Google-Dienste nutzen</a>; Sie können auch das <a href="https://tools.google.com/dlpage/gaoptout?hl=de" style={{color:'#8a6d33'}}>Browser-Add-on zur Deaktivierung von Google Analytics</a> verwenden.</p>

        <h2 style={S.h2}>Speicherdauer</h2>
        <p style={S.p}>Die erforderliche Aufbewahrungsdauer für Anfragedaten, Notizen und Korrespondenz richtet sich danach, ob die Anfrage noch bearbeitet wird, ob sie zu einer Beauftragung führt und welche Aufbewahrungspflichten gelten. Wenn eine Anfrage im Verwaltungsbereich als abgeschlossen markiert wird, wird sie dadurch nicht automatisch gelöscht. Fragen zur Aufbewahrung Ihrer Daten und Löschanfragen richten Sie an <a href="mailto:itineraryofturkiye@gmail.com" style={{color:'#8a6d33'}}>itineraryofturkiye@gmail.com</a>.</p>

        <h2 style={S.h2}>Ihre Rechte</h2>
        <p style={S.p}>Je nach Wohnsitz haben Sie das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit und Widerspruch (Art. 15–21 DSGVO; Art. 11 des türkischen KVKK). Kontaktieren Sie uns dazu über die Website. Sie können sich zudem bei Ihrer Aufsichtsbehörde beschweren (Türkei: KVKK; EU: Ihre lokale Datenschutzbehörde; UK: ICO).</p>

        <h2 style={S.h2}>Änderungen</h2>
        <p style={S.p}>Aktualisierungen dieser Erklärung veröffentlichen wir auf dieser Seite.</p>
        <p style={{...S.p, marginTop:'34px', fontSize:'13px', color:'#455c64'}}>Weitere Angaben: <Link href="/de/terms" style={{color:'#8a6d33',fontWeight:600}}>AGB</Link> · <Link href="/de/impressum" style={{color:'#8a6d33',fontWeight:600}}>Impressum</Link></p>
      </div>
    </div></Shell>
  );
}
