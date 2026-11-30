import EditorialPhoto from '@/app/components/EditorialPhoto';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';

import Icon from '../components/Icon';

export default function AboutPage() {
  const features = [
    {
      icon: 'landmark',
      title: 'Leisure & Tourism',
      desc: 'Curated holidays and travel experiences across Türkiye',
    },
    {
      icon: 'medical',
      title: 'Health travel guides',
      desc: 'General information on public registers, quotes and questions for your provider',
    },
    {
      icon: 'briefcase',
      title: 'Practical travel guides',
      desc: 'Arrival, transport, costs and destination choices at your own pace',
    },
    {
      icon: 'globe',
      title: 'Guides in several languages',
      desc: 'Find the themed English collection and available translations',
    },
  ];

  return (
    <main style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", background: '#fffaf1', minHeight: '100vh' }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --ink: #071726; --navy: #081f35; --navy-2: #0c3555;
          --gold: #c9a96a; --aqua: #8ed8dc; --ivory: #fffaf1;
          --muted: #647889; --line: rgba(8,31,53,.14);
          --shadow-sm: 0 2px 8px rgba(7,23,38,.08);
          --shadow-md: 0 8px 24px rgba(7,23,38,.12);
          --shadow-lg: 0 20px 60px rgba(7,23,38,.16);
        }
        .nav { position: sticky; top: 0; z-index: 50; background: rgba(255,250,241,.95); border-bottom: 1px solid var(--line); backdrop-filter: blur(20px); }
        .nav-inner { max-width: 1240px; margin: 0 auto; height: 92px; display: flex; align-items: center; justify-content: space-between; padding: 0 32px; }
        .brand { text-decoration: none; display: flex; align-items: center; }
        .brand img { height: 84px; width: 84px; object-fit: contain; background: #fffdf7; border-radius: 50%; padding: 6px; box-shadow: 0 2px 12px rgba(0,0,0,.22); }
        .nav-links { display: flex; align-items: center; gap: 28px; }
        .nav-links a { color: var(--ink); text-decoration: none; font-size: 14px; font-weight: 600; transition: color 0.2s; }
        .nav-links a:hover, .nav-links a.active { color: var(--gold); }
        .btn-primary { min-height: 44px; padding: 0 22px; border-radius: 999px; background: linear-gradient(135deg, #0f6ea8, var(--navy-2)); color: #fff; font-size: 13px; font-weight: 800; border: none; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; transition: all 0.3s; box-shadow: var(--shadow-md); }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: var(--shadow-lg); }

        /* HERO */
        .hero { background: linear-gradient(135deg, #071726 0%, #0c3555 100%); color: #fff; padding: 80px 0 70px; position: relative; overflow: hidden; }
        .hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at 80% 20%, rgba(142,216,220,.12), transparent 40%); }
        .hero-inner { max-width: 1240px; margin: 0 auto; padding: 0 32px; position: relative; z-index: 1; display: grid; grid-template-columns: 1fr 1.1fr; align-items: center; gap: clamp(24px, 5vw, 72px); }
        .eyebrow { display: inline-flex; align-items: center; color: var(--gold); font-size: 11px; font-weight: 900; letter-spacing: .18em; text-transform: uppercase; margin-bottom: 20px; }
        .eyebrow::before { content: ''; width: 34px; height: 1px; margin-right: 12px; background: currentColor; }
        .hero h1 { font-family: var(--font-playfair), serif; font-size: clamp(42px, 7vw, 90px); line-height: .88; color: #fff; margin-bottom: 24px; }
        .hero h1 span { color: var(--aqua); }
        .hero p { max-width: 620px; color: rgba(255,250,241,.75); font-size: 17px; line-height: 1.8; }

        /* CONTENT */
        .content { max-width: 1240px; margin: 0 auto; padding: 80px 32px; }
        .two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: start; }
        .section-text p { color: var(--muted); font-size: 16px; line-height: 1.85; margin-bottom: 20px; }
        .section-text p:last-child { margin-bottom: 0; }

        /* IMAGE */


        /* FEATURES GRID */
        .features-section { background: linear-gradient(135deg, var(--navy), var(--navy-2)); padding: 80px 0; }
        .features-inner { max-width: 1240px; margin: 0 auto; padding: 0 32px; }
        .features-title { font-family: var(--font-playfair), serif; font-size: clamp(32px, 5vw, 56px); color: #fff; margin: 16px 0 48px; line-height: 1; }
        .features-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .feature-card { padding: 28px; border: 1px solid rgba(255,250,241,.12); border-radius: 20px; background: rgba(255,255,255,.06); transition: all 0.3s; }
        .feature-card:hover { background: rgba(255,255,255,.1); border-color: rgba(201,169,106,.3); transform: translateY(-4px); }
        .feature-icon { font-size: 32px; margin-bottom: 16px; }
        .feature-title { color: #fff; font-size: 16px; font-weight: 900; margin-bottom: 8px; }
        .feature-desc { color: rgba(255,250,241,.65); font-size: 13px; line-height: 1.6; }

        /* CTA */
        .cta-section { padding: 80px 0; text-align: center; background: #fff; }
        .cta-inner { max-width: 640px; margin: 0 auto; padding: 0 32px; }
        .cta-inner h2 { font-family: var(--font-playfair), serif; font-size: clamp(28px, 4vw, 48px); color: var(--navy); margin-bottom: 16px; }
        .cta-inner p { color: var(--muted); font-size: 16px; line-height: 1.75; margin-bottom: 32px; }

        /* FOOTER */
        .footer { background: var(--ink); color: rgba(255,250,241,.6); padding: 40px 0; text-align: center; font-size: 13px; }

        @media (max-width: 900px) {
          .two-col { grid-template-columns: 1fr; gap: 40px; }
          .hero-inner { grid-template-columns: 1fr; }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .nav-links { gap: 16px; }
        }
        @media (max-width: 600px) {
          .features-grid { grid-template-columns: 1fr; }
          .hero h1 { font-size: 42px; }
        }
        @media (max-width: 700px) {
          .nav-inner { height: auto; flex-wrap: wrap; padding: 10px 16px; gap: 6px; justify-content: center; }
          .brand img { height: 62px; width: 62px; padding: 5px; }
          .nav-links { flex-wrap: wrap; justify-content: center; gap: 12px 16px; }
          .nav-links a { font-size: 13px; }
        }
        a:focus-visible, button:focus-visible { outline: 3px solid #8ed8dc; outline-offset: 2px; border-radius: 6px; }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation: none !important; transition: none !important; }
        }
      `}</style>

      <SiteHeader />

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div>
            <div className="eyebrow">Who We Are</div>
            <h1>Your trusted guide<br /><span>to Türkiye.</span></h1>
            <p>
              Itinerary of Türkiye was founded with a single purpose — to ensure that every visitor to this remarkable country finds exactly what they are looking for.
            </p>
          </div>
          <EditorialPhoto src="/images/dest/istanbul.jpg" alt="The Süleymaniye Mosque above the Istanbul skyline at dusk" caption="Istanbul" sizes="(max-width: 900px) calc(100vw - 64px), 46vw" priority />
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="content">
        <div className="two-col">
          <div className="section-text">
            <p>
              Explore Türkiye with practical guides or ask us to help shape a private itinerary around your dates, interests and needs.
            </p>
            <p>
              Our destination and arrival guides help you compare places, travel options and what to prepare before your visit. Private planning starts with a written scope and fee.
            </p>
            <p>
              For health travel, we publish general information only. Use the guides to find public registers and prepare questions for your own licensed provider.
            </p>
          </div>
          <EditorialPhoto src="/images/home/uchisar-guide.webp" alt="Uçhisar Castle and the surrounding village rooftops in Cappadocia" caption="Uçhisar, Cappadocia" sizes="(max-width: 900px) calc(100vw - 64px), 44vw" />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <div className="features-inner">
          <div className="eyebrow" style={{color: 'var(--gold)'}}>What We Offer</div>
          <h2 className="features-title">Ways to plan<br />your visit.</h2>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card">
                <div className="feature-icon"><Icon name={f.icon as never} size={24} /></div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-inner">
          <h2>Ready to start your journey?</h2>
          <p>Share the dates, interests and practical priorities for your private trip. We will discuss the part you would like help planning.</p>
          <Link className="btn-primary" href="/contact">Discuss a private trip</Link>
        </div>
      </section>

      {/* FOOTER */}
            <section style={{maxWidth:'860px',margin:'0 auto',padding:'0 32px 64px'}}>
        <h2 style={{fontFamily:"var(--font-playfair), serif",fontSize:'28px',color:'var(--ink, #081f35)',marginBottom:'14px'}}>Who runs Itinerary of Türkiye</h2>
        <p style={{fontSize:'15.5px',lineHeight:1.85,color:'inherit',opacity:.9,marginBottom:'12px'}}>
          Itinerary of Türkiye is based in Istanbul and provides independent private trip planning. You can find our contact details and published company information in the <Link href="/legal-notice">legal notice</Link>.
        </p>
        <p style={{fontSize:'15.5px',lineHeight:1.85,color:'inherit',opacity:.9}}>
          Clients pay for the private travel planning they commission. We describe the approach in
          {' '}<Link href="/standard" style={{color:'#8a6d33',fontWeight:600}}>The ITO Standard</Link>.
        </p>
      </section>

<footer className="footer">
        <p>© {new Date().getFullYear()} Itinerary of Türkiye. All rights reserved. · <Link href="/privacy" style={{color:'inherit'}}>Privacy</Link> · <Link href="/terms" style={{color:'inherit'}}>Terms</Link> · <Link href="/legal-notice" style={{color:'inherit'}}>Legal Notice</Link> · <Link href="/future-services" style={{color:'inherit'}}>Future Services</Link> · <Link href="/blog" style={{color:'inherit'}}>Guides</Link></p>
      </footer>
    </main>
  );
}
