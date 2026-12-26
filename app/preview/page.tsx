import Image from 'next/image';
import Link from 'next/link';
import AdvisorForm from './AdvisorForm';
import CompareTool from './CompareTool';
import HeroLooks from './HeroLooks';
import Shell from './Shell';
import { categories, cities, criteria, tiers } from './data';
import styles from './Preview.module.css';

const asks = [
  { title: 'A treatment', text: 'Compare clinics on the same six checks, then plan the stay around your appointments.', href: '#selection' },
  { title: 'A journey', text: 'Build a day-by-day plan in two minutes and see where an advisor would improve it.', href: '/preview/plan' },
  { title: 'Both', text: 'Recover somewhere worth staying. Tell us the dates and we design the whole visit.', href: '#advisor' },
];

const worries = [
  { question: 'Who will actually do the procedure?', reality: 'In high-volume clinics the doctor on the website is not always the person in the room.', answer: 'We ask in writing who performs each stage, and show the answer on the profile.' },
  { question: 'What does the quote leave out?', reality: 'Packages differ in what they count: grafts, crowns, nights, medication, a second visit.', answer: 'We compare itemised quotes line by line, so you see the real total before you pay a deposit.' },
  { question: 'Who answers once you are home?', reality: 'Results show months later, when the sales contact has moved on to the next patient.', answer: 'We check how follow-up works before you travel, and stay reachable after you leave.' },
];

const steps = [
  { title: 'Tell us the dates and the reason', text: 'Three fields and a note. No documents, photos or medical reports at this stage.', cost: 'Free' },
  { title: 'A person replies within one working day', text: 'You get honest first thoughts: what is realistic, what to ask, and whether we can help at all.', cost: 'Free' },
  { title: 'Choose how much we should arrange', text: 'Guidance, a fully planned stay, or someone beside you. The fee is written down before work begins.', cost: 'Written fee' },
  { title: 'Travel with someone on your side', text: 'A day-by-day plan, a contact who speaks your language, and a follow-up after you are home.', cost: 'Included in your level' },
];

const proof = [
  { figure: '0', label: 'Paid listings', text: 'No clinic, hotel or restaurant can buy a place or a higher position.' },
  { figure: '6', label: 'Checks per entry', text: 'The same six for every name, each with the source and the date we looked.' },
  { figure: '578', label: 'Guides in our library', text: 'Written by the ITO Editorial Team, with official sources linked.' },
  { figure: '1 day', label: 'To a first reply', text: 'From a person, on working days. If we cannot help, we say so.' },
];

export default function PreviewHome() {
  return (
    <Shell>
      <HeroLooks />

      <section className={styles.askBand} aria-labelledby="ask-title">
        <div className={styles.wrap}>
          <h2 className={styles.askTitle} id="ask-title">What brings you to Türkiye?</h2>
          <div className={styles.askGrid}>
            {asks.map((ask) => (
              <Link key={ask.title} className={styles.askCard} href={ask.href}>
                <strong>{ask.title}</strong>
                <span>{ask.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="why" aria-labelledby="why-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Why people write to us</p>
              <h2 id="why-title">The price is rarely the problem. <em>Choosing blind is.</em></h2>
            </div>
            <p>Most people who plan treatment or a serious trip in Türkiye are not short of offers. They are short of a way to tell them apart.</p>
          </header>
          <ol className={styles.worries}>
            {worries.map((worry, index) => (
              <li key={worry.question}>
                <span>0{index + 1}</span>
                <h3>{worry.question}</h3>
                <p>{worry.reality}</p>
                <p className={styles.worryAnswer}><b>What we do</b>{worry.answer}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="about" aria-labelledby="about-title">
        <div className={`${styles.wrap} ${styles.side}`}>
          <figure className={styles.sidePhoto}>
            <Image src="/images/istanbul/bosphorus-ferry.jpg" alt="A ferry crossing the Bosphorus in Istanbul" fill sizes="(max-width: 980px) 100vw, 44vw" />
            <figcaption>Istanbul, where our advisors live and work.</figcaption>
          </figure>
          <div>
            <p className={styles.label}>Who we are</p>
            <h2 id="about-title">We work for one side. <em>Yours.</em></h2>
            <p className={styles.sideLede}>Itinerary of Türkiye is a small advisory team in Istanbul. We research clinics, hotels and tables against published checks, plan the visit around your dates, and stay with you in your own language while you are here.</p>
            <table className={styles.ledger}>
              <caption>Where our income comes from</caption>
              <tbody>
                <tr><th scope="row">You</th><td>One written fee, agreed before any work starts</td></tr>
                <tr><th scope="row">Clinics, hotels, restaurants</th><td>Nothing. No listing fee, no paid placement</td></tr>
                <tr><th scope="row">Commission on what you book</th><td>None. You pay each provider directly</td></tr>
              </tbody>
            </table>
            <p className={styles.sideNote}>That is why a place can leave the ITO List the day it stops passing, and why we can tell you when we are not the right help.</p>
          </div>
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

      <section className={styles.section} id="steps" aria-labelledby="steps-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>How it works</p>
              <h2 id="steps-title">Four steps. <em>No commitment in the first two.</em></h2>
            </div>
            <p>You always know what happens next, what it costs and who is responsible for it.</p>
          </header>
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <span>{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <small>{step.cost}</small>
              </li>
            ))}
          </ol>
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

      <section className={`${styles.section} ${styles.sectionDark}`} id="proof" aria-labelledby="proof-title">
        <div className={styles.wrap}>
          <header className={styles.head}>
            <div>
              <p className={styles.label}>Check us yourself</p>
              <h2 id="proof-title">Nothing here asks you <em>to take our word.</em></h2>
            </div>
            <p>We do not publish testimonials we cannot trace. What we can show is the work, and where each claim comes from.</p>
          </header>
          <dl className={styles.proof}>
            {proof.map((item) => <div key={item.label}><dt>{item.figure}</dt><dd><b>{item.label}</b>{item.text}</dd></div>)}
          </dl>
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
