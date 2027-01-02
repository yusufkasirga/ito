import Shell from '@/app/(en)/preview/Shell';
import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { destinationSlugs } from '@/app/(en)/destinations/destinationData';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { destinationPhoto } from '../destinations/photography';

function slugify(x: string) {
  const map: Record<string,string> = { 'ç':'c','ğ':'g','ı':'i','İ':'i','ö':'o','ş':'s','ü':'u','â':'a' };
  return x.toLowerCase().replace(/[çğıİöşüâ]/g, (c) => map[c] || c);
}

export const metadata: Metadata = {
  title: 'All Türkiye Destinations — Where We Can Take You',
  description: 'From Istanbul and Cappadocia to the Aegean coast and the wild east — 60 of Türkiye’s most rewarding destinations, and a private advisory that plans any of them around you.',
  alternates: { canonical: `${SITE_URL}/all-turkiye-destinations` },
};

// Ayrı sayfası olmayan alt bölgeler üst rehbere gider (kopya içerik yerine).
const ALIASES: Record<string, string> = {
  goreme: 'cappadocia', uchisar: 'cappadocia', oludeniz: 'fethiye', sumela: 'trabzon',
  uludag: 'bursa', kekova: 'kas', cunda: 'ayvalik', cirali: 'olympos',
};

const DESTINATIONS: { name: string; note?: string }[] = [
  { name: 'Istanbul', note: 'Two continents' }, { name: 'Cappadocia', note: 'Balloons & valleys' },
  { name: 'Antalya', note: 'Riviera capital' }, { name: 'Bodrum', note: 'Aegean chic' },
  { name: 'Fethiye', note: 'Lagoons & gulets' }, { name: 'Izmir', note: 'Easy Aegean' },
  { name: 'Pamukkale', note: 'White terraces' }, { name: 'Ephesus', note: 'Ancient city' },
  { name: 'Bursa', note: 'Green & thermal' }, { name: 'Ankara', note: 'The capital' },
  { name: 'Trabzon', note: 'Black Sea green' }, { name: 'Konya', note: 'City of Rumi' }, { name: 'Mardin', note: 'Stone & Mesopotamia' }, { name: 'Gaziantep', note: 'Capital of flavour' },
  { name: 'Şanlıurfa', note: 'Göbekli Tepe' }, { name: 'Çanakkale', note: 'Troy & Gallipoli' }, { name: 'Marmaris', note: 'Bays & boats' }, { name: 'Alanya', note: 'Castle on the sea' },
  { name: 'Kaş', note: 'Lycian harbour' }, { name: 'Kalkan', note: 'Rooftops & villas' }, { name: 'Göcek', note: 'Twelve Islands' }, { name: 'Ölüdeniz', note: 'In the Fethiye guide' },
  { name: 'Datça', note: 'Where two seas meet' }, { name: 'Ayvalık', note: 'Olive oil & islands' }, { name: 'Assos', note: 'Temple above the sea' }, { name: 'Safranbolu', note: 'Ottoman timber town' },
  { name: 'Amasya', note: 'River & rock tombs' }, { name: 'Sinop', note: 'Northernmost point' }, { name: 'Rize', note: 'Tea & highlands' }, { name: 'Artvin', note: 'Wild north-east' },
  { name: 'Kars', note: 'Snow & Ani' }, { name: 'Van', note: 'Lake & breakfast' }, { name: 'Erzurum', note: 'Snow & Seljuk stone' }, { name: 'Nemrut', note: 'Giant stone heads' },
  { name: 'Sümela', note: 'In the Trabzon guide' }, { name: 'Uludağ', note: 'In the Bursa guide' }, { name: 'Side', note: 'Temple by the sea' }, { name: 'Kekova', note: 'In the Kaş guide' },
  { name: 'Göreme', note: 'In the Cappadocia guide' }, { name: 'Uçhisar', note: 'In the Cappadocia guide' }, { name: 'Şirince', note: 'Hill village' }, { name: 'Foça', note: 'Monk seal coast' },
  { name: 'Cunda', note: 'In the Ayvalık guide' }, { name: 'Akyaka', note: 'Slow town' }, { name: 'Dalyan', note: 'Rock tombs & turtles' }, { name: 'Patara', note: 'Endless beach' },
  { name: 'Olympos', note: 'Ruins & flames' }, { name: 'Cirali', note: 'In the Olympos guide' }, { name: 'Bozcaada', note: 'Wine island' }, { name: 'Gökçeada', note: 'Largest island' },
  { name: 'Kuşadası', note: 'Gateway to Ephesus' }, { name: 'Didim', note: 'Temple of Apollo' }, { name: 'Bergama', note: 'Pergamon' }, { name: 'Afyon', note: 'Thermal spas' },
  { name: 'Eskişehir', note: 'Student city' }, { name: 'Hatay', note: 'Ancient Antioch' }, { name: 'Adana', note: 'Kebab capital' }, { name: 'Diyarbakır', note: 'Walls on the Tigris' },
  { name: 'Edirne', note: 'Home of Selimiye' }, { name: 'Bitlis', note: 'Ahlat & crater lake' },
  { name: 'Kayseri', note: 'Erciyes & Kültepe' }, { name: 'Mersin', note: 'Sea castles & sinkholes' },
  { name: 'Sivas', note: 'Seljuk portals & Divriği' }, { name: 'Samsun', note: 'Delta, canyon & 1919' },
  { name: 'Kastamonu', note: 'Canyons & a painted mosque' }, { name: 'Bolu', note: 'Forest lakes & Ottoman towns' },
  { name: 'Isparta', note: 'Lake Eğirdir, roses & lavender' },
  { name: 'Çorum', note: 'Hattusa & the Hittites' }, { name: 'Aksaray', note: 'Ihlara Valley & Sultanhanı' },
  { name: 'Niğde', note: 'Gümüşler & the Aladağlar' },
];

export default function DestinationsPage() {
  return (
    <Shell live><div className="dl">
      <style>{`
        .dl { font-family: var(--font-inter), system-ui, sans-serif; background: #10243a; min-height: 100vh; color: #faf7f0; }
        .dl * { box-sizing: border-box; }
        .dl-wrap { max-width: 1240px; margin: 0 auto; padding: 140px 28px 110px; }
        .dl-eyebrow { color: #d8b878; font-size: 12px; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; }
        .dl-h1 { font-family: var(--display); font-weight: 600; font-size: clamp(44px, 8vw, 120px); margin: 14px 0 22px; line-height: .94; letter-spacing: -.05em; max-width: 14ch; }
        .dl-lede { font-size: 16.5px; line-height: 1.8; color: rgba(255,250,241,.8); max-width: 700px; margin-bottom: 44px; }
        .dl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
        .dl-card { position: relative; display: flex; flex-direction: column; justify-content: flex-end; min-width: 0; aspect-ratio: 4 / 5; border-radius: 7px; overflow: hidden; text-decoration: none; color: #faf7f0; background: #18334c;
          border: 1px solid rgb(250 247 240 / 22%); box-shadow: 0 12px 24px rgb(0 0 0 / 18%); transition: transform .3s cubic-bezier(.2,.7,.3,1), border-color .3s; }
        .dl-card-photo, .dl-card-photo > div { position: absolute; inset: 0; }
        .dl-card-photo > div { aspect-ratio: auto; border: 0; border-radius: 0; box-shadow: none; }
        .dl-card:hover { transform: translateY(-5px); border-color: rgba(216,184,120,.5); }
        .dl-card:focus-visible { outline: 2px solid #8fe3d4; outline-offset: 4px; }
        .dl-card-body { position: relative; z-index: 2; padding: clamp(10px, 2vw, 20px); }
        .dl-card-body::before { position: absolute; inset: -24px 0 0; z-index: -1; background: linear-gradient(180deg, transparent, rgb(7 23 38 / 82%) 24px, rgb(7 23 38 / 96%)); content: ''; }
        .dl-city { font-family: var(--display); font-size: clamp(18px, 2.4vw, 26px); font-weight: 700; line-height: 1.1; letter-spacing: -.01em; overflow-wrap: anywhere; }
        .dl-note { font-size: 12px; color: #faf7f0; margin-top: 5px; }
        .dl-photo-note { font-size: 12px; color: #ccd5dc; margin-top: 4px; }
        .dl-tag, .dl-arrow { position: absolute; top: 10px; z-index: 2; border-radius: 40px; background: rgb(7 23 38 / 82%); color: #faf7f0; }
        .dl-tag { left: 10px; padding: 4px 7px; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
        .dl-arrow { right: 10px; padding: 1px 7px; transition: transform .3s, color .3s; }
        .dl-card:hover .dl-arrow { transform: translate(3px,-3px); color: #d8b878; }
        .dl-cta { margin-top: 50px; padding: 44px 36px; border-radius: 22px; background: linear-gradient(150deg, rgba(216,184,120,.14), rgba(142,216,220,.05)); border: 1px solid rgba(216,184,120,.22); text-align: center; }
        .dl-cta h2 { font-family: var(--font-playfair), serif; font-size: 30px; margin: 10px 0 12px; }
        .dl-cta p { font-size: 15.5px; line-height: 1.8; color: rgba(255,250,241,.8); max-width: 580px; margin: 0 auto 22px; }
        .dl-btn { display: inline-block; padding: 14px 32px; border-radius: 999px; background: #c9a96a; color: #081f35; font-weight: 800; font-size: 14px; text-decoration: none; }
        .dl-cta small { display: block; margin-top: 16px; font-size: 13px; color: rgba(255,250,241,.6); }
        .dl-cta a.link { color: #d8b878; font-weight: 700; }
        @media (max-width: 620px) { .dl-wrap { padding: 116px 20px 70px; } .dl-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; } }
        @media (prefers-reduced-motion: reduce) { .dl-card, .dl-arrow { transition: none; } .dl-card:hover, .dl-card:hover .dl-arrow { transform: none; } }
      `}</style>

      <div className="dl-wrap">
        <span className="dl-eyebrow">All Türkiye Destinations</span>
        <h1 className="dl-h1">Sixty reasons to come — <em style={{ color: '#ffb48a' }}>one</em> way to see them.</h1>
        <p className="dl-lede">
          Türkiye is far larger than the postcard. These are the places travellers ask us about most —
          from the obvious icons to the quiet coves. Wherever you want to go, we plan it privately,
          honestly, and around you.
        </p>

        <div className="dl-grid">
          {DESTINATIONS.map((c) => {
            const own = slugify(c.name);
            const slug = ALIASES[own] ?? own;
            const hasPage = destinationSlugs.includes(slug);
            const photo = destinationPhoto(own);
            return (
              <a
                key={c.name}
                href={hasPage ? `/destinations/${slug}` : `/contact?d=${encodeURIComponent(c.name)}`}
                className="dl-card"
              >
                {photo && <EditorialPhoto className="dl-card-photo" src={photo.src} alt="" position={photo.position} sizes="(max-width: 620px) calc((100vw - 52px) / 2), (max-width: 760px) 33vw, 250px" />}
                {hasPage && <span className="dl-tag">Guide</span>}
                <span className="dl-arrow" aria-hidden="true">↗</span>
                <div className="dl-card-body">
                  <div className="dl-city">{c.name}</div>
                  {c.note && <div className="dl-note">{c.note}</div>}
                  {photo?.sourcePlace && <div className="dl-photo-note">Photo · {photo.sourcePlace}</div>}
                </div>
              </a>
            );
          })}
        </div>

        <div className="dl-cta">
          <span className="dl-eyebrow">Not sure where to start?</span>
          <h2>That is exactly what we are for.</h2>
          <p>
            Most first-time visitors try to see too much. We help you choose the few places that fit your
            time, your pace and your reasons for coming — and tell you honestly what to skip.
          </p>
          <Link href="/contact" className="dl-btn">Start planning</Link>
          <small>
            See how we work in <Link href="/how-we-work" className="link">How we work</Link> · our commitments in <Link href="/standard" className="link">The ITO Standard</Link>
          </small>
        </div>
      </div>
    </div></Shell>
  );
}
