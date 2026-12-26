import Image from 'next/image';
import Link from 'next/link';
import AdvisorForm from '../AdvisorForm';
import CompareTool from '../CompareTool';
import Shell from '../Shell';
import styles from '../Preview.module.css';

const facts = [
  { label: 'Best months', value: 'April to June, September to November' },
  { label: 'Days to allow', value: 'Four for the city, seven with treatment' },
  { label: 'Airports', value: 'IST on the European side, SAW on the Asian side' },
  { label: 'Where to base', value: 'Karaköy, Sultanahmet or Nişantaşı' },
];

const jumps = [
  { label: 'Why you are coming', href: '#reasons' },
  { label: 'The Selection', href: '#selection' },
  { label: 'Where to stay', href: '#areas' },
  { label: 'Ready plans', href: '#plans' },
  { label: 'All guides', href: '#guides' },
  { label: 'Questions', href: '#faq' },
  { label: 'Advisor', href: '#advisor' },
];

const reasons = [
  { title: 'First visit', text: 'The essential sights in an order that avoids queues and long transfers.', cta: 'Build a four-day plan', href: '/preview/plan?city=istanbul&days=4' },
  { title: 'Treatment and recovery', text: 'Clinics that pass our checks, and hotels close enough to make recovery easy.', cta: 'Plan around a clinic', href: '/preview/plan?city=istanbul&days=7&purpose=treatment' },
  { title: 'Food', text: 'Meyhanes, lokantas and the markets of the Asian side, booked at the right hour.', cta: 'Read the food guide', href: '/blog/istanbul-food-guide' },
  { title: 'With a companion', text: 'What the person travelling with you can do on your procedure day.', cta: 'See companion ideas', href: '/blog/companion-itinerary-istanbul' },
];

const areas = [
  { name: 'Karaköy and Galata', text: 'Ferries, galleries and restaurants on the doorstep. Lively at night, some hills.', href: '/blog/galata-karakoy-istanbul' },
  { name: 'Sultanahmet', text: 'Walk to Hagia Sophia and Topkapı before the crowds. Quiet after dinner.', href: '/blog/3-days-in-istanbul-itinerary' },
  { name: 'Nişantaşı', text: 'Flat, elegant and close to most private clinics. The practical choice for recovery.', href: '/destinations/nisantasi-istanbul-guide' },
  { name: 'Bosphorus shore', text: 'Palace hotels on the water. The most beautiful stay, the longest transfers.', href: '/blog/bosphorus-palace-hotels' },
  { name: 'Kadıköy and Moda', text: 'The Asian side, where residents eat and stroll. Best for a second visit.', href: '/destinations/kadikoy-moda-istanbul' },
  { name: 'Balat and Fener', text: 'Colourful streets and small churches on the Golden Horn. A place to visit more than to stay.', href: '/blog/balat-fener-istanbul-guide' },
];

const plans = [
  { day: '3 days', title: 'A short first visit', text: 'Old city, Bosphorus, Galata.', href: '/preview/plan?city=istanbul&days=3' },
  { day: '5 days', title: 'The city at an easy pace', text: 'Adds the Asian side and the bazaars.', href: '/preview/plan?city=istanbul&days=5' },
  { day: '7 days', title: 'Treatment with a stay', text: 'Clinic days first, gentle days after.', href: '/preview/plan?city=istanbul&days=7&purpose=treatment' },
  { day: '10 days', title: 'Istanbul and Cappadocia', text: 'Six days in the city, then the valleys.', href: '/preview/plan?city=istanbul&days=10' },
];

const guides = [
  { title: 'Arriving', links: [
    { label: 'IST or SAW: transfers and timing', href: '/blog/istanbul-airport-transfer' },
    { label: 'Ferries, metro and trams', href: '/blog/istanbul-public-transport-guide' },
    { label: 'Where to stay in Istanbul', href: '/blog/where-to-stay-in-istanbul' },
    { label: 'Day trips from Istanbul', href: '/blog/day-trips-from-istanbul' },
    { label: 'Istanbul to Cappadocia', href: '/destinations/istanbul-to-cappadocia-transport' },
  ] },
  { title: 'Seeing the city', links: [
    { label: 'Three days in Istanbul', href: '/blog/3-days-in-istanbul-itinerary' },
    { label: 'Choosing a Bosphorus cruise', href: '/blog/bosphorus-cruise-istanbul' },
    { label: 'Grand Bazaar and Spice Bazaar', href: '/blog/grand-bazaar-istanbul-tips' },
    { label: 'Historic hamams', href: '/blog/best-hamam-istanbul' },
    { label: 'Princes’ Islands day trip', href: '/blog/princes-islands-istanbul' },
  ] },
  { title: 'Eating and drinking', links: [
    { label: 'Istanbul food guide', href: '/blog/istanbul-food-guide' },
    { label: 'Meyhane etiquette', href: '/blog/istanbul-meyhane-etiquette' },
    { label: 'Michelin-starred dining', href: '/blog/michelin-restaurants-turkey-2026' },
    { label: 'Halal fine dining', href: '/blog/halal-fine-dining-istanbul' },
    { label: 'Rooftops and terraces', href: '/services/best-rooftops-istanbul' },
  ] },
  { title: 'Treatment in Istanbul', links: [
    { label: 'How to verify a clinic', href: '/blog/verify-clinic-in-turkey' },
    { label: 'Questions to ask before a deposit', href: '/blog/questions-to-ask-clinic-turkey' },
    { label: 'Hair transplant guide', href: '/blog/hair-transplant-turkey-2026-guide' },
    { label: 'Dental tourism guide', href: '/blog/dental-tourism-turkey-2026' },
    { label: 'Choosing a recovery hotel', href: '/blog/recovery-hotel-istanbul' },
  ] },
];

const faq = [
  { q: 'How many days do I need in Istanbul?', a: 'Four days cover the old city, the Bosphorus, Galata and the Asian side without rushing. Add three or more if you are combining the visit with treatment, because the first days after a procedure should stay quiet.' },
  { q: 'Which side of the city should I stay on?', a: 'Most first-time visitors are happiest on the European side, in Karaköy or Sultanahmet. If you are here for a clinic, choose a hotel within fifteen minutes of it. Traffic decides more than distance does.' },
  { q: 'How does ITO choose the clinics, hotels and restaurants it lists?', a: 'Each category has six published criteria, and every score links to its evidence. We are paid by our clients and do not accept payment from the places we list.' },
  { q: 'Can ITO book everything for me?', a: 'Yes. An advisor can review a plan you made, design the whole stay, or stay at your side in Istanbul. The fee is agreed in writing before any work begins.' },
];

export default function IstanbulPreview() {
  return (
    <Shell>
      <section className={styles.cityHero} aria-labelledby="city-title">
        <Image className={styles.heroImage} src="/images/istanbul/golden-horn-rooftops.jpg" alt="" fill priority sizes="100vw" />
        <div className={styles.heroShade} />
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <p className={styles.crumbs}><Link href="/preview">ITO</Link> / <Link href="/preview#cities">Cities</Link> / Istanbul</p>
          <h1 id="city-title">Istanbul</h1>
          <p className={styles.heroLede}>Where to stay, eat and be treated, what to see in which order, and someone in the city to arrange it.</p>
          <p style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
            <Link className={`${styles.button} ${styles.buttonLight}`} href="/preview/plan?city=istanbul">Build my Istanbul plan<span aria-hidden="true">→</span></Link>
            <a className={`${styles.button} ${styles.buttonGhost}`} href="#advisor">Talk to an advisor</a>
          </p>
        </div>
      </section>

      <div className={styles.facts}>
        <dl className={`${styles.wrap} ${styles.factsGrid}`}>
          {facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
      </div>
      <nav className={styles.jump} aria-label="On this page">
        <ul className={styles.wrap}>{jumps.map((jump) => <li key={jump.href}><a href={jump.href}>{jump.label}</a></li>)}</ul>
      </nav>

      <section className={styles.sectionTight} id="reasons" aria-labelledby="reasons-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div><p className={styles.label}>Start here</p><h2 id="reasons-title">What brings you to Istanbul?</h2></div>
            <p>The right plan depends on why you are coming. Choose the closest and we take you to the next step.</p>
          </header>
          <div className={styles.reasons}>
            {reasons.map((reason) => (
              <Link key={reason.title} className={styles.reason} href={reason.href} prefetch={false}>
                <strong>{reason.title}</strong><span>{reason.text}</span><em>{reason.cta} →</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="selection" aria-labelledby="selection-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div><p className={styles.label}>The Selection in Istanbul</p><h2 id="selection-title">Clinics, hotels and tables that pass our checks.</h2></div>
            <p>Compare two or three on the same criteria. <Link className={styles.textLink} href="/preview#method">How we choose</Link></p>
          </header>
          <CompareTool />
        </div>
      </section>

      <section className={styles.section} id="areas" aria-labelledby="areas-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div><p className={styles.label}>Where to stay</p><h2 id="areas-title">Six neighbourhoods, honestly described.</h2></div>
            <p>The area you sleep in decides how much of each day goes to traffic. <Link className={styles.textLink} href="/blog/where-to-stay-in-istanbul">Read the full comparison</Link></p>
          </header>
          <div className={styles.areas}>
            {areas.map((area) => (
              <div key={area.name} className={styles.area}>
                <strong>{area.name}</strong><p>{area.text}</p>
                <Link className={styles.textLink} href={area.href} prefetch={false} aria-label={`Guide to ${area.name}`}>Guide →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="plans" aria-labelledby="plans-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div><p className={styles.label}>Ready plans</p><h2 id="plans-title">Open one and make it yours.</h2></div>
            <p>Each opens in the plan builder, where you can change the days, the pace and what you enjoy.</p>
          </header>
          <div className={styles.reasons}>
            {plans.map((plan) => (
              <Link key={plan.day} className={styles.reason} href={plan.href} prefetch={false}>
                <span className={styles.label}>{plan.day}</span><strong>{plan.title}</strong><span>{plan.text}</span><em>Open the plan →</em>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="guides" aria-labelledby="guides-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div><p className={styles.label}>Istanbul library</p><h2 id="guides-title">Everything we have written about the city.</h2></div>
            <p>Grouped by the question you are trying to answer.</p>
          </header>
          <div className={styles.guideCols}>
            {guides.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.links.map((link) => <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}</Link></li>)}</ul>
              </div>
            ))}
          </div>
          <p className={styles.byline}>Written and checked by the ITO Editorial Team in Istanbul.</p>
        </div>
      </section>

      <section className={`${styles.sectionTight} ${styles.faq}`} id="faq" aria-labelledby="faq-title">
        <div className={styles.wrap}>
          <h2 id="faq-title" style={{ fontSize: 'clamp(28px, 3.2vw, 40px)', marginBottom: 20 }}>Questions about Istanbul</h2>
          {faq.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="advisor" aria-labelledby="advisor-title">
        <div className={`${styles.wrap} ${styles.advisor}`}>
          <div>
            <p className={styles.label}>Talk to an advisor</p>
            <h2 id="advisor-title">Planning Istanbul? Ask someone who lives here.</h2>
            <p style={{ color: 'rgb(255 255 255 / 0.8)' }}>Tell us your dates and what matters most. The first reply is free and comes from a person.</p>
            <ul className={styles.advisorPoints}>
              <li>A reply within one working day</li>
              <li>Hotels and clinics matched to each other by distance</li>
              <li>A clear written fee before anything is booked</li>
            </ul>
          </div>
          <AdvisorForm page="/preview/istanbul" context="City page: Istanbul." />
        </div>
      </section>
    </Shell>
  );
}
