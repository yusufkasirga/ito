import Image from 'next/image';
import Link from 'next/link';
import AdvisorForm from './AdvisorForm';
import CompareTool from './CompareTool';
import HeroScene from './HeroScene';
import Shell from './Shell';
import Story from './Story';
import { categories, cities, criteria, tiers } from './data';
import styles from './Preview.module.css';

const asks = [
  { title: 'A treatment', text: 'Compare clinics on the same six checks, then plan the stay around your appointments.', href: '#selection' },
  { title: 'A journey', text: 'Build a day-by-day plan in two minutes and see where an advisor would improve it.', href: '/preview/plan' },
  { title: 'Both', text: 'Recover somewhere worth staying. Tell us the dates and we design the whole visit.', href: '#advisor' },
];

export default function PreviewHome() {
  return (
    <Shell floatCta={false}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <HeroScene />
        <div className={styles.heroVeil} />
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <p className={styles.label}>The ITO List · 2027</p>
          <h1 id="hero-title">Türkiye, chosen <em>with evidence.</em></h1>
          <p className={styles.heroLede}>Clinics, hotels and tables that pass published checks. An advisor in Istanbul who plans your visit around them.</p>
          <div className={styles.heroActions}>
            <a className={`${styles.button} ${styles.buttonLight}`} href="#advisor">Talk to an advisor<span aria-hidden="true">→</span></a>
            <Link className={`${styles.button} ${styles.buttonGhost}`} href="/preview/plan">Build my plan</Link>
          </div>
          <div className={styles.ask}>
            <p className={styles.askTitle}>What brings you to Türkiye?</p>
            <div className={styles.askGrid}>
              {asks.map((ask) => (
                <Link key={ask.title} className={styles.askCard} href={ask.href}>
                  <strong>{ask.title}</strong>
                  <span>{ask.text}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <span className={styles.scrollHint} aria-hidden="true">Scroll</span>
      </section>

      <div className={styles.promiseBand}>
        <ul className={`${styles.wrap} ${styles.promise}`}>
          <li><strong>Paid only by you</strong>No clinic, hotel or restaurant pays to be listed or ranked.</li>
          <li><strong>Every score has a source</strong>Licences, written quotes and dated reviews you can open.</li>
          <li><strong>A person, not a call centre</strong>One advisor in Istanbul from first message to follow-up.</li>
        </ul>
      </div>

      <Story />

      <section className={styles.section} id="selection" aria-labelledby="selection-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>The ITO List</p>
              <h2 id="selection-title">Compare before <em>you commit.</em></h2>
            </div>
            <p>Each place answers the same questions. Pick two or three and read the evidence side by side, including what is still unanswered.</p>
          </header>
          <CompareTool />
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="method" aria-labelledby="method-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>How we choose</p>
              <h2 id="method-title">Six checks. <em>The same for everyone.</em></h2>
            </div>
            <p>A place enters the ITO List when it passes every check, and leaves when it stops passing. Two marks exist: Selected, and Distinguished for the few that lead on most criteria.</p>
          </header>
          <div className={styles.method}>
            {categories.filter((category) => category.id !== 'transfers').map((category) => (
              <div key={category.id} className={styles.methodCol}>
                <h3>{category.label}</h3>
                <ol>{criteria[category.id].map((item) => <li key={item.id}>{item.label}</li>)}</ol>
              </div>
            ))}
          </div>
          <ul className={styles.pledge}>
            <li><strong>No paid listings</strong><span>We do not sign paid agreements with clinics. Our only income is the fee our clients pay us.</span></li>
            <li><strong>Reviews, filtered and linked</strong><span>We read Trustpilot, Google and patient forums, remove what cannot be traced, and link what remains.</span></li>
            <li><strong>Re-checked on a schedule</strong><span>Each entry shows the date it was last verified. A serious complaint triggers a review at once.</span></li>
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="cities" aria-labelledby="cities-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Cities</p>
              <h2 id="cities-title">Start with <em>a place.</em></h2>
            </div>
            <p>Each city page brings together its ITO List, the neighbourhoods to stay in, ready-made plans and every guide we have written about it.</p>
          </header>
        </div>
        <div className={styles.rail}>
          {cities.map((city, index) => (
            <Link key={city.name} className={styles.city} href={city.href} prefetch={false}>
              <Image src={city.image} alt="" fill sizes="(max-width: 640px) 78vw, 380px" />
              <span className={styles.cityNo}>0{index + 1}</span>
              <span className={styles.cityText}><strong>{city.name}</strong><span>{city.line}</span></span>
            </Link>
          ))}
        </div>
        <div className={styles.wrap}>
          <p className={styles.railHint}>Drag or scroll sideways for more cities.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="service" aria-labelledby="service-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Three ways to travel with us</p>
              <h2 id="service-title">Same destination. <em>You choose the cabin.</em></h2>
            </div>
            <p>The clinics and places are the same at every level. What changes is how much we arrange and how close we stay.</p>
          </header>
          <div className={styles.tiers}>
            {tiers.map((tier) => (
              <article key={tier.name} className={`${styles.tier} ${tier.featured ? styles.tierFeatured : ''}`}>
                <p className={styles.tierCabin}>{tier.cabin}</p>
                <h3>{tier.name}</h3>
                <p className={styles.tierWho}>{tier.who}</p>
                <ul>{tier.includes.map((item) => <li key={item}>{item}</li>)}</ul>
                <a className={`${styles.button} ${tier.featured ? '' : styles.buttonGhost}`} href="#advisor">Ask about {tier.name}</a>
              </article>
            ))}
          </div>
          <p className={styles.tierNote}>Fees are agreed in writing before any work starts. Treatment and hotels are paid directly to the provider.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="advisor" aria-labelledby="advisor-title">
        <div className={`${styles.wrap} ${styles.advisor}`}>
          <div>
            <p className={styles.label}>Talk to an advisor</p>
            <h2 id="advisor-title">Tell us the dates. <em>We tell you what is realistic.</em></h2>
            <p style={{ color: 'rgb(255 255 255 / 0.8)' }}>The first reply is free and comes from a person. If we are not the right help, we will say so.</p>
            <ul className={styles.advisorPoints}>
              <li>A reply within one working day, by email or WhatsApp</li>
              <li>Your shortlist checked against our criteria</li>
              <li>A clear written fee before anything is booked</li>
            </ul>
          </div>
          <AdvisorForm page="/preview" />
        </div>
      </section>
    </Shell>
  );
}
