import Image from 'next/image';
import Link from 'next/link';
import AdvisorForm from './AdvisorForm';
import CompareTool from './CompareTool';
import Shell from './Shell';
import { categories, cities, criteria, reports, tiers } from './data';
import styles from './Preview.module.css';

const asks = [
  { title: 'A treatment', text: 'Compare clinics on the same six checks, then plan the stay around your appointments.', href: '#selection' },
  { title: 'A journey', text: 'Build a day-by-day plan in two minutes and see where an advisor would improve it.', href: '/preview/plan' },
  { title: 'Both', text: 'Recover somewhere worth staying. Tell us the dates and we design the whole visit.', href: '#advisor' },
];

const sampleDays = [
  { day: 'Day 1', title: 'Arrive, settle in Nişantaşı', text: 'Private transfer, consultation at the clinic, dinner five minutes from the hotel.' },
  { day: 'Day 2', title: 'Procedure day', text: 'Your companion follows the Bosphorus by ferry. Room service is arranged for the evening.' },
  { day: 'Day 3', title: 'Rest, first check', text: 'A short morning visit to the clinic, then a quiet afternoon in a garden café.' },
  { day: 'Day 4', title: 'The old city, gently', text: 'Hagia Sophia and the Basilica Cistern with a guide and a car, no queues, no sun.' },
];

export default function PreviewHome() {
  return (
    <Shell>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Image className={styles.heroImage} src="/images/hero-poster-1920x1080.jpg" alt="" fill priority sizes="100vw" />
        <div className={styles.heroShade} />
        <div className={`${styles.wrap} ${styles.heroInner}`}>
          <p className={styles.label}>The ITO Selection · Istanbul, 2027</p>
          <h1 id="hero-title">Türkiye, chosen <em>with evidence.</em></h1>
          <p className={styles.heroLede}>Clinics, hotels and restaurants that pass published criteria, and an advisor in Istanbul who plans your visit around them.</p>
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
          <ul className={styles.promise}>
            <li><strong>Paid only by you</strong>No clinic, hotel or restaurant pays to be listed or ranked.</li>
            <li><strong>Every score has a source</strong>Licences, written quotes and dated reviews you can open.</li>
            <li><strong>A person, not a call centre</strong>One advisor in Istanbul from first message to follow-up.</li>
          </ul>
        </div>
      </section>

      <section className={styles.section} id="selection" aria-labelledby="selection-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>The Selection</p>
              <h2 id="selection-title">Compare before you commit.</h2>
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
              <h2 id="method-title">Six checks. The same for everyone.</h2>
            </div>
            <p>A place enters the Selection when it passes every check, and leaves when it stops passing. Two marks exist: Selected, and Distinguished for the few that lead on most criteria.</p>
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

      <section className={styles.section} aria-labelledby="plan-title">
        <div className={`${styles.wrap} ${styles.planTeaser}`}>
          <div>
            <p className={styles.label}>Plan builder</p>
            <h2 id="plan-title">See your days before you book anything.</h2>
            <p>Choose a city, the number of days and what the trip is for. You get a realistic day-by-day plan, with the reasoning behind the order, in about two minutes.</p>
            <p style={{ marginTop: 24 }}><Link className={styles.button} href="/preview/plan">Build my plan<span aria-hidden="true">→</span></Link></p>
          </div>
          <ol className={styles.miniDays} aria-label="Example plan">
            {sampleDays.map((item) => <li key={item.day}><b>{item.day}</b><strong>{item.title}</strong><span>{item.text}</span></li>)}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="cities" aria-labelledby="cities-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Cities</p>
              <h2 id="cities-title">Start with a place.</h2>
            </div>
            <p>Each city page brings together its Selection, the neighbourhoods to stay in, ready-made plans and every guide we have written about it.</p>
          </header>
          <div className={styles.cityGrid}>
            {cities.map((city) => (
              <Link key={city.name} className={styles.city} href={city.href} prefetch={false}>
                <Image src={city.image} alt="" fill sizes="(max-width: 640px) 100vw, 400px" />
                <span className={styles.cityText}><strong>{city.name}</strong><span>{city.line}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="reports-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Experiences</p>
              <h2 id="reports-title">What people report, months later.</h2>
            </div>
            <p>We favour reports written long after the visit, with photos and with problems. Each one links to where it was published. <span className={styles.sampleFlag}>Sample data</span></p>
          </header>
          <div className={styles.reports}>
            {reports.map((report) => (
              <article key={report.text} className={styles.report}>
                <div className={styles.reportTop}><span>{report.topic}</span><span>{report.stage}</span></div>
                <p>{report.text}</p>
                <small>{report.source}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="service" aria-labelledby="service-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Three ways to travel with us</p>
              <h2 id="service-title">Same destination. You choose the cabin.</h2>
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
            <h2 id="advisor-title">Tell us the dates. We will tell you what is realistic.</h2>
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
