import EditorialPhoto from '@/app/components/EditorialPhoto';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';

import { whatsAppUrl, WHATSAPP_E164_NUMBER } from '@/lib/config';
import Icon from '../components/Icon';
import LeadForm from '../components/LeadForm';

export default function ContactPage() {
  const raw = WHATSAPP_E164_NUMBER || '+905539981836';
  const digits = raw.replace(/\D/g, '');
  const phone = digits.length === 12
    ? `+${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8, 10)} ${digits.slice(10)}`
    : raw;

  return (
    <main style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", background: 'linear-gradient(165deg, #071726 0%, #0c3555 100%)', minHeight: '100vh', color: '#fffaf1' }}>
      <SiteHeader />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .ct-wrap { max-width: 1040px; margin: 0 auto; padding: 40px 32px 80px; }
        .ct-back { display: inline-block; color: #c9a96a; font-weight: 700; text-decoration: none; margin-bottom: 30px; font-size: 13px; }
        .ct-eyebrow { color: #c9a96a; font-size: 11px; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; }
        .ct-h1 { font-family: var(--font-playfair), serif; font-size: clamp(32px, 6vw, 52px); margin: 10px 0 14px; line-height: 1.05; }
        .ct-intro { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, .92fr); align-items: center; gap: 22px 38px; margin-bottom: 32px; }
        @media (max-width: 700px) { .ct-intro { grid-template-columns: 1fr; } }
        .ct-lede { font-size: 16.5px; line-height: 1.8; color: rgba(255,250,241,.82); max-width: 620px; }
        .ct-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; align-items: start; }
        .ct-channels { display: flex; flex-direction: column; gap: 16px; }
        .ct-chan { display: flex; gap: 14px; align-items: flex-start; padding: 18px 20px; border: 1px solid rgba(255,250,241,.14); border-radius: 16px; background: rgba(255,255,255,.04); text-decoration: none; color: inherit; transition: border-color .2s, background .2s; }
        .ct-chan:hover { border-color: #c9a96a; background: rgba(255,255,255,.07); }
        .ct-chan-ico { color: #c9a96a; margin-top: 2px; }
        .ct-chan-t { font-weight: 800; font-size: 15px; margin-bottom: 3px; }
        .ct-chan-s { font-size: 13.5px; color: rgba(255,250,241,.7); line-height: 1.5; word-break: break-word; }
        .ct-note { margin-top: 22px; font-size: 12.5px; line-height: 1.7; color: rgba(255,250,241,.62); background: rgba(201,169,106,.1); border: 1px solid rgba(201,169,106,.22); border-radius: 12px; padding: 14px 16px; }
        .ct-form-head { font-family: var(--font-playfair), serif; font-size: 22px; margin-bottom: 14px; }
        .ct-footer { margin-top: 56px; padding-top: 22px; border-top: 1px solid rgba(255,250,241,.1); font-size: 12px; color: rgba(255,250,241,.55); text-align: center; }
        .ct-footer a { color: inherit; }
        @media (max-width: 820px) { .ct-grid { grid-template-columns: 1fr; gap: 32px; } }
      `}</style>

      <div className="ct-wrap">
        <Link href="/" className="ct-back">← Back to home</Link>

        <div className="ct-intro">
          <div>
            <span className="ct-eyebrow">Get in touch</span>
            <h1 className="ct-h1">Let&apos;s plan your Türkiye.</h1>
            <p className="ct-lede">
              Tell us about your private trip to Türkiye or ask a general question.
              For private trip planning, we agree the scope and service fee in writing before paid work begins.
            </p>
          </div>
          <EditorialPhoto src="/images/dest/bodrum.jpg" alt="A sailboat on the water below Bodrum Castle" caption="Bodrum harbour" sizes="(max-width: 700px) calc(100vw - 48px), 43vw" priority />
        </div>

        <div className="ct-grid">
          {/* Sol: doğrudan kanallar */}
          <div>
            <div className="ct-channels">
              <a className="ct-chan" href={whatsAppUrl('Hello Itinerary of Türkiye, I have a question about planning a trip.')} target="_blank" rel="noopener noreferrer" data-wa-source="contact_page">
                <span className="ct-chan-ico"><Icon name="whatsapp" size={22} /></span>
                <span>
                  <span className="ct-chan-t">WhatsApp</span>
                  <span className="ct-chan-s">Send a short message about your plans</span>
                </span>
              </a>

              <a className="ct-chan" href="mailto:info@itineraryofturkiye.com">
                <span className="ct-chan-ico"><Icon name="message" size={22} /></span>
                <span>
                  <span className="ct-chan-t">Email</span>
                  <span className="ct-chan-s">info@itineraryofturkiye.com</span>
                </span>
              </a>

              <a className="ct-chan" href={`tel:${digits}`}>
                <span className="ct-chan-ico"><Icon name="plane" size={22} /></span>
                <span>
                  <span className="ct-chan-t">Phone</span>
                  <span className="ct-chan-s">{phone}</span>
                </span>
              </a>
            </div>

            <p className="ct-note">
              <Icon name="lock" size={13} style={{ marginRight: 6, verticalAlign: -2 }} />
              Please leave medical reports, photos, passports and payment details out of your first message.
            </p>
          </div>

          {/* Sağ: form */}
          <div>
            <div className="ct-form-head">Or send us the essentials</div>
            <LeadForm />
          </div>
        </div>

        <div className="ct-footer">
          © {new Date().getFullYear()} Itinerary of Türkiye ·{' '}
          <Link href="/standard">The ITO Standard</Link> ·{' '}
          <Link href="/how-we-work">How we work</Link> ·{' '}
          <Link href="/legal-notice">Legal Notice</Link>
        </div>
      </div>
    </main>
  );
}
