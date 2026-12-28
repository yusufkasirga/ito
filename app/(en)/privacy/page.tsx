import Shell from '@/app/(en)/preview/Shell';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getStaticPageAlternates } from '@/lib/site-seo';

export const metadata: Metadata = {
  title: 'Privacy Policy — Itinerary of Türkiye',
  description: 'How Itinerary of Türkiye handles enquiry forms, private enquiry records, email and WhatsApp contact, and your rights under GDPR and KVKK.',
  alternates: getStaticPageAlternates('/privacy'),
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

export default function PrivacyPage() {
  return (
    <Shell live><div style={S.main}>
      <div style={S.wrap}>
        <Link href="/" style={S.back}>← Back to home</Link>
        <h1 style={S.h1}>Privacy Policy</h1>
        <p style={S.meta}>Last updated: 28 December 2026</p>
        <EditorialPhoto className={photoStyles.band} src="/images/dest/antalya.jpg" alt="" sizes="(max-width: 920px) calc(100vw - 56px), 820px" position="center 54%" />

        <h2 style={S.h2}>Who we are</h2>
        <p style={S.p}>Itinerary of Türkiye (Yenibosna Tax Office, Tax No. 76003842, Istanbul, Türkiye) (&quot;we&quot;, &quot;us&quot;) operates itineraryofturkiye.com. We act as the data controller for the processing described below. You can contact us through the contact section of our website.</p>

        <h2 style={S.h2}>Enquiry forms</h2>
        <p style={S.p}>You can enquire about a private trip or ask a general question without creating an account. When you submit the form, we collect your name, country if provided, email address and/or phone number, enquiry category and preferred contact method. For a private trip, we receive your travel timing and any details you share about your group, places, interests, sample itinerary, requested support and planning note. For a general enquiry, we receive the text of your question. We receive the form language and the page where you submitted it. We use these details to respond and discuss the next steps you request.</p>
        <p style={S.p}>Enquiry records, their follow-up status and internal team notes are stored in private Vercel Blob storage. Authorised team members can view and update these records through a password-protected administration area. After saving an enquiry, the site uses Web3Forms to email it to our team mailbox, so that we can reply to you directly. That email contains the details you entered in the form.</p>
        <p style={S.p}>You can also send us the text of an offer you received from a clinic. We use that text, your name and your email address only to write our reading of the offer and reply to you. The text can show which treatment you are considering, so please leave out medical reports, photos and identity details. You can ask us to delete it at any time.</p>

        <h2 style={S.h2}>Administration and security</h2>
        <p style={S.p}>The administration area uses an essential sign-in cookie lasting up to eight hours. It is HttpOnly, so browser scripts cannot read it, and contains no enquiry details. This cookie is used for team access, not for visitor accounts. To limit abusive submissions and sign-in attempts, the application uses rate-limit identifiers; where an IP address is used, only a keyed hash is stored for this purpose, not the raw address in an enquiry record.</p>

        <h2 style={S.h2}>WhatsApp contact</h2>
        <p style={S.p}>If you choose to message us through WhatsApp (Meta Platforms Ireland Ltd.), WhatsApp transmits the message under its own terms and privacy policy. We use the name, phone number and message content you share to respond and discuss the next steps you request. Where the GDPR applies, the legal bases are steps requested before entering into a contract (Art. 6(1)(b)) and our legitimate interest in responding to enquiries (Art. 6(1)(f)).</p>

        <h2 style={S.h2}>Please do not send sensitive data</h2>
        <p style={S.p}>Use the form for planning and contact details. Keep health information, medical reports, photos, passport documents and payment details out of the form, website search and initial messages.</p>

        <h2 style={S.h2}>Service providers</h2>
        <p style={S.p}>Vercel hosts this website and provides the private storage used for enquiry records. Hosting logs may include request information such as the IP address, browser information and URL, which may be processed for security and delivery. Web3Forms delivers the enquiry email to our team, and our email provider stores it in our mailbox. See <a href="https://vercel.com/docs/vercel-blob/using-blob-sdk" style={{color:'#8a6d33'}}>Vercel&apos;s storage documentation</a> and <a href="https://docs.web3forms.com/getting-started/faq" style={{color:'#8a6d33'}}>Web3Forms&apos; privacy information</a> for more information.</p>

        <h2 style={S.h2}>Website analytics</h2>
        <p style={S.p}>When enabled, Vercel Web Analytics helps us measure page visits, form submissions and clicks on WhatsApp links. Our action events may include the page path, language and the location of the link on the page. They do not contain form field values or messages. To tell real readers apart from automated traffic, the site also records once per browser tab whether a visit included scrolling or another interaction and lasted at least a few seconds; this uses session storage in your browser, not a cookie, and contains no personal details. The site removes the guide search term from the page URL in analytics events. The search term is part of the page request and may still appear in hosting logs. See <a href="https://vercel.com/docs/analytics/privacy-policy" style={{color:'#8a6d33'}}>Vercel&apos;s Web Analytics privacy information</a>.</p>

        <p style={S.p}>We also use Google Tag Manager and Google Analytics (Google Ireland Ltd. / Google LLC) to understand how visitors find and use the site. Google Analytics may set first-party cookies and receives information such as the page address (including any guide search term), referrer, approximate location, device and browser details, and the form submission and WhatsApp click events described above. It does not receive form field values or messages. For visitors in the European Economic Area, the United Kingdom and Switzerland, analytics and advertising storage are switched off by default, so Google only receives cookieless signals. The administration area does not load these tags. See <a href="https://policies.google.com/technologies/partner-sites" style={{color:'#8a6d33'}}>how Google uses data from sites that use its services</a>; you can also use the <a href="https://tools.google.com/dlpage/gaoptout" style={{color:'#8a6d33'}}>Google Analytics opt-out add-on</a>.</p>

        <h2 style={S.h2}>Retention</h2>
        <p style={S.p}>How long enquiry records, notes and correspondence need to be kept depends on whether the enquiry is still being handled, whether it leads to an engagement, and any applicable record-keeping obligations. Marking an enquiry complete in the administration area does not automatically erase it. You can ask about the retention of your records or request deletion by emailing <a href="mailto:itineraryofturkiye@gmail.com" style={{color:'#8a6d33'}}>itineraryofturkiye@gmail.com</a>.</p>

        <h2 style={S.h2}>Your rights</h2>
        <p style={S.p}>Depending on your location, you may have the right to access, correct, delete, restrict or port your data, and to object to processing (GDPR Art. 15–21; Turkish KVKK Art. 11). To exercise these rights, contact us through the website. You may also lodge a complaint with your supervisory authority (in Türkiye: KVKK; in the EU: your local data protection authority; in the UK: the ICO).</p>

        <h2 style={S.h2}>Changes</h2>
        <p style={S.p}>We will post any updates to this policy on this page.</p>

        <p style={{...S.p, marginTop:'34px', fontSize:'13px', color:'#455c64'}}>See also: <Link href="/terms" style={{color:'#8a6d33',fontWeight:600}}>Terms of Service</Link> · <Link href="/legal-notice" style={{color:'#8a6d33',fontWeight:600}}>Legal Notice</Link></p>
      </div>
    </div></Shell>
  );
}
