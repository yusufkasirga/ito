import Link from 'next/link';
import Image from 'next/image';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import photoStyles from '@/app/(en)/components/EditorialPhoto.module.css';
import { whatsAppUrl } from '@/lib/config';

// Instagram bio hedef sayfası — kendi "link-in-bio"muz.
// UTM'ler Instagram trafiğini analytics'te ayrıştırır.
const UTM = '?utm_source=instagram&utm_medium=links-de';

export default function LinksPage() {
  const links = [
    { emoji: '💬', title: 'Schreiben Sie uns auf WhatsApp', sub: 'Fragen zu Ihrer privaten Reise', href: whatsAppUrl('Hallo! Ich habe eine Frage zur privaten Reiseplanung.'), external: true, primary: true },
    { emoji: '📚', title: 'Ratgeber & Kostenartikel', sub: 'Haare, Zähne, Ästhetik, Reiserouten — ehrliche Ratgeber 2026', href: `/de/blog${UTM}` },
    { emoji: '🏥', title: 'Ratgeber für Gesundheitsreisen', sub: 'Öffentliche Register und Fragen für den Anbieter', href: `/de${UTM}#health` },
    { emoji: '🗺️', title: 'Private Türkei-Erlebnisse', sub: 'Kappadokien, Istanbul, die Ägäis — maßgeschneidert', href: `/de${UTM}#tourism` },
    { emoji: '✦', title: 'So funktioniert es', sub: 'Drei Schritte, null Stress', href: `/de${UTM}#contact` },
  ];
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(160deg, #071726, #0c3555)', fontFamily: "var(--font-inter), system-ui, sans-serif", padding: '48px 20px 60px' }}>
      <style>{`
        .lk-wrap { max-width: 480px; margin: 0 auto; text-align: center; }
        .lk-logo { height: 88px; width: auto; }
        .lk-name { font-family: var(--font-playfair), serif; color: #fff; font-size: 26px; margin: 14px 0 6px; }
        .lk-tag { color: rgba(255,250,241,.65); font-size: 13.5px; line-height: 1.6; }
        .lk-tag b { color: #c9a96a; font-weight: 700; }
        .lk-btn { box-sizing: border-box; display: flex; align-items: center; gap: 14px; text-align: left; width: 100%; padding: 16px 20px; margin-bottom: 14px; border-radius: 18px; text-decoration: none; border: 1px solid rgba(255,250,241,.16); background: rgba(255,255,255,.05); transition: transform .25s ease, border-color .25s ease, background .25s ease; }
        .lk-btn:hover { transform: translateY(-2px); border-color: rgba(201,169,106,.6); background: rgba(255,255,255,.09); }
        .lk-btn.primary { background: linear-gradient(135deg, #c9a96a, #b8955a); border: none; }
        .lk-btn.primary .lk-t { color: #071726; }
        .lk-btn.primary .lk-s { color: rgba(7,23,38,.75); }
        .lk-e { font-size: 24px; }
        .lk-t { color: #fff; font-weight: 800; font-size: 15px; }
        .lk-s { color: rgba(255,250,241,.6); font-size: 12.5px; margin-top: 2px; }
        .lk-foot { color: rgba(255,250,241,.4); font-size: 12px; margin-top: 26px; }
        .lk-foot a { color: rgba(255,250,241,.6); text-decoration: none; }
        a:focus-visible { outline: 3px solid #8ed8dc; outline-offset: 2px; border-radius: 8px; }
      `}</style>
      <div className="lk-wrap">
        <Image className="lk-logo" src="/logo.png" alt="Itinerary of Türkiye" width={96} height={96} />
        <h1 className="lk-name">Itinerary of Türkiye</h1>
        <p className="lk-tag"><b>Private Reiseplanung</b> und praktische Ratgeber für die Türkei.</p>
        <EditorialPhoto
          src="/images/dest/kas.jpg"
          alt=""
          sizes="(max-width: 520px) calc(100vw - 40px), 480px"
          className={photoStyles.band}
        />
        {links.map((l) => (
          <a key={l.title} className={`lk-btn ${l.primary ? 'primary' : ''}`} href={l.href} {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span className="lk-e">{l.emoji}</span>
            <span>
              <span className="lk-t" style={{ display: 'block' }}>{l.title}</span>
              <span className="lk-s" style={{ display: 'block' }}>{l.sub}</span>
            </span>
          </a>
        ))}
        <p className="lk-foot"><Link href="/de">itineraryofturkiye.com/de</Link> · @itineraryofturkiye</p>
      </div>
    </main>
  );
}
