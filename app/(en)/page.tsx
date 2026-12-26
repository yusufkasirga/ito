import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AdvisorForm from './preview/AdvisorForm';
import Checks from './preview/Checks';
import ListDuel from './preview/ListDuel';
import { getDuelGroups } from './preview/duelGroups';
import { formatChecked, getListEntries, getScan, listCategories } from '@/lib/ito-list';
import FitQuiz from './preview/FitQuiz';
import HeroLooks from './preview/HeroLooks';
import HeroLoop from './preview/HeroLoop';
import Levels from './preview/Levels';
import OfferScan from './preview/OfferScan';
import Shell from './preview/Shell';
import { SITE_URL } from '@/lib/config';
import { GUIDE_TOPICS, guideListingHref } from '@/lib/guide-topics';
import { homeTaskGroups } from '@/lib/home-task-links';
import { homeAlternates } from '@/lib/site-seo';
import styles from './preview/Preview.module.css';

const title = 'Itinerary of Türkiye | Clinics, Stays and Journeys, Chosen with Evidence';
const description = 'An Istanbul advisory team paid only by you. Compare clinics, hotels and tables on the same entry questions, send us an offer to read, and plan the visit around your dates.';
const shareImage = '/videos/loops/galata.jpg';

export const metadata: Metadata = {
  title,
  description,
  alternates: homeAlternates,
  openGraph: { title, description, url: SITE_URL + '/', type: 'website', locale: 'en_US', images: [shareImage] },
};

const cities = [
  { name: 'Istanbul', href: '/destinations/istanbul', image: '/images/dest/istanbul.jpg', line: 'Clinics, palaces on the water and two continents of food.' },
  { name: 'Cappadocia', href: '/destinations/cappadocia', image: '/images/dest/cappadocia.jpg', line: 'Cave suites, valleys and a balloon at dawn.' },
  { name: 'Antalya', href: '/destinations/antalya', image: '/images/dest/antalya.jpg', line: 'Dental care and recovery beside the Mediterranean.' },
  { name: 'Bodrum', href: '/destinations/bodrum', image: '/images/dest/bodrum.jpg', line: 'Summer on the Aegean, by boat and by table.' },
  { name: 'İzmir', href: '/destinations/izmir', image: '/images/dest/izmir.jpg', line: 'Ephesus, the Urla wine route and an easy pace.' },
  { name: 'Kaş', href: '/destinations/kas', image: '/images/dest/kas.jpg', line: 'A small harbour town on the Lycian coast.' },
];

const essentials = [
  { label: 'Check a clinic or provider', href: '/blog/verify-clinic-in-turkey' },
  { label: 'Read an itemised treatment quote', href: '/services/reading-medical-quote-turkey' },
  { label: 'Plan follow-up before you travel', href: '/blog/medical-aftercare-abroad-turkey' },
  { label: 'Istanbul transport', href: '/blog/istanbul-public-transport-guide' },
  { label: 'Trip costs', href: '/blog/turkey-trip-cost-2026' },
  { label: 'Where to stay', href: '/blog/where-to-stay-in-istanbul' },
  { label: 'SIM and internet', href: '/blog/turkiye-mobile-data-sim-esim-visitors' },
  { label: 'Urgent help', href: '/urgent-help' },
];


const paths = [
  { title: 'A treatment', image: '/images/home/aesthetic-clinic.jpg', text: 'Compare clinics on the same entry questions, then plan the stay around your appointments.', next: ['Tell us the procedure and your dates', 'Read two or three places side by side', 'Travel with the open questions answered'], href: '#selection', cta: 'Compare clinics' },
  { title: 'A journey', image: '/images/dest/cappadocia.jpg', text: 'Tell us the cities, the days and the pace. An advisor shapes a day-by-day plan you can still change.', next: ['Pick cities, days and pace', 'Get a plan you can edit', 'Have an advisor reserve it'], href: '/services/tourism', cta: 'How private planning works' },
  { title: 'Both', image: '/images/dest/datca.jpg', text: 'Recover somewhere worth staying. Tell us the dates and we design the whole visit.', next: ['Appointments first', 'Quiet days placed after them', 'The holiday around the rest'], href: '#advisor', cta: 'Talk to an advisor' },
];

const steps = [
  { title: 'Tell us the dates and the reason', text: 'Three fields and a note. No documents, photos or medical reports at this stage.', cost: 'Free', get: 'You get: a confirmation that a person has it.' },
  { title: 'A person replies within one working day', text: 'Honest first thoughts: what is realistic, what to ask, and whether we can help at all.', cost: 'Free', get: 'You get: a first reading of your plan or quotes.' },
  { title: 'Choose how much we should arrange', text: 'Guidance, a fully planned stay, or someone beside you. The fee is written down before work begins.', cost: 'Fixed fee, in writing', get: 'You get: a one-page scope with the price.' },
  { title: 'Travel with someone on your side', text: 'A day-by-day plan, a contact who speaks your language, and a follow-up after you are home.', cost: 'Included in your level', get: 'You get: the trip, and a name to call.' },
];

const origins = [
  { city: 'New York', hours: 10, note: 'Nonstop to Istanbul, about ten hours. Istanbul is seven or eight hours ahead of you.' },
  { city: 'London', hours: 4, note: 'Nonstop to Istanbul, about four hours. Istanbul is two or three hours ahead of you.' },
  { city: 'Toronto', hours: 10, note: 'Nonstop to Istanbul, about ten hours. Istanbul is seven or eight hours ahead of you.' },
];

const assurances = [
  { title: 'Everything in English', text: 'Your advisor, your plan and every document we send are in English, written by people, not translated at the last minute.' },
  { title: 'Your money never passes through us', text: 'You pay the clinic, the hotel and the restaurant yourself. Our fee is the only invoice you receive from us.' },
  { title: 'Someone answers after you fly home', text: 'The same contact stays reachable in your time zone, when the questions that matter usually begin.' },
];

const proofBase = [
  { count: 0, suffix: '', label: 'Paid listings', text: 'No clinic, hotel or restaurant can buy a place or a higher position.' },
  { count: 560, suffix: '+', label: 'Guides in our library', text: 'Written by the ITO Editorial Team, with official sources linked.' },
  { count: 1, suffix: ' day', label: 'To a first reply', text: 'From a person, on working days. If we cannot help, we say so.' },
];

const week = [
  { day: 'Day 1', title: 'Landing', text: 'Your name on a card at arrivals. Twenty minutes later you are watching the city from the back seat.', image: '/images/home/kadikoy-ferry-pier.webp' },
  { day: 'Day 2', title: 'The consultation', text: 'Your interpreter sits beside you. Every question from your list gets a written answer.', image: '/images/istanbul/balat-houses.jpg' },
  { day: 'Day 3', title: 'The day itself', text: 'Nothing else is planned. Your advisor waits, and drives back to the hotel with you.', image: '/images/home/hair-restoration.jpg' },
  { day: 'Day 4', title: 'Rest', text: 'A quiet room on the water, meals that suit recovery, and a phone that someone answers.', image: '/images/istanbul/ortakoy-mosque.jpg' },
  { day: 'Day 5', title: 'Check-up, then the Bosphorus', text: 'A short visit in the morning. In the afternoon the ferry, slowly, with tea.', image: '/images/istanbul/bosphorus-ferry.jpg' },
  { day: 'Day 6', title: 'The city, at your pace', text: 'The bazaar before the crowds and a table locals book for themselves.', image: '/images/home/grand-bazaar-lamps.jpg' },
  { day: 'Day 7', title: 'Home', text: 'A driver to the airport, your documents in one folder, and a date for the first follow-up.', image: '/images/istanbul/maidens-tower.jpg' },
];

const leftOut = [
  { reason: 'Would not name the operating doctor in writing', note: 'If we cannot learn who performs the procedure, neither can you.' },
  { reason: 'No itemised quote after two requests', note: 'A single package price hides what is counted and what is extra.' },
  { reason: 'Authorisation we could not verify', note: 'We check the public registers ourselves. A certificate on a wall is not enough.' },
  { reason: 'Reviews that lead nowhere', note: 'Praise that cannot be traced to a dated, independent source does not count.' },
  { reason: 'Pressure to pay before questions are answered', note: 'Countdowns and “last places” are sales tools. They tell you nothing about care.' },
  { reason: 'No written plan for after you fly home', note: 'Follow-up that depends on one coordinator’s goodwill is not a plan.' },
];

const after = ['Your note reaches an advisor in Istanbul', 'A person replies within one working day', 'You decide whether to go further. No charge until then'];

export default function Home() {
  const all = getListEntries();
  const scan = getScan();
  const sum = (key: 'examined' | 'onList' | 'reviewed' | 'pending') => scan.categories.reduce((total, item) => total + item[key], 0);
  const outReasons = scan.categories.flatMap((item) => item.eliminated);
  const totals = { examined: sum('examined'), onList: sum('onList'), reviewed: sum('reviewed'), pending: sum('pending'), out: outReasons.reduce((total, item) => total + item.count, 0) };
  const byCategory = listCategories.map((category) => ({ category, entries: all.filter((entry) => entry.category === category.id) }));
  const duelGroups = getDuelGroups();
  const checkGroups = byCategory.filter((item) => item.entries.length > 0).map(({ category, entries }) => ({
    id: category.id,
    label: category.label,
    total: entries.length,
    rows: entries[0].checks.map((check) => {
      const statuses = entries.map((entry) => entry.checks.find((item) => item.id === check.id)?.status);
      return { id: check.id, label: check.label, question: check.question, verified: statuses.filter((status) => status === 'verified').length, stated: statuses.filter((status) => status === 'stated').length };
    }),
  }));
  const proof = [
    proofBase[0],
    { count: totals.examined, suffix: '', label: 'Places examined so far', text: `${totals.onList} on the ITO List, ${totals.reviewed} reviewed with open questions, ${totals.out} left out. Every statement carries its source.` },
    ...proofBase.slice(1),
  ];
  return (
    <Shell live dock>
      <HeroLooks />

      <section className={styles.paths} aria-labelledby="ask-title">
        <div className={styles.wrap}>
          <h2 className={styles.pathsTitle} id="ask-title" data-reveal>What brings you <em>to Türkiye?</em></h2>
          <div className={styles.pathsRow}>
            {paths.map((path, index) => (
              <Link key={path.title} className={styles.path} href={path.href} data-reveal style={{ '--d': `${index * 90}ms` } as React.CSSProperties}>
                <Image src={path.image} alt="" fill sizes="(max-width: 980px) 100vw, 60vw" quality={85} />
                <span className={styles.pathNo}>0{index + 1}</span>
                <span className={styles.pathText}>
                  <strong>{path.title}</strong>
                  <span>{path.text}</span>
                  <span className={styles.pathNext}>{path.next.map((item, at) => <i key={item}><b>{at + 1}</b>{item}</i>)}</span>
                  <em>{path.cta}<span aria-hidden="true"> →</span></em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.scanSection} id="why" aria-labelledby="why-title">
        <header className={`${styles.wrap} ${styles.scanHead}`} data-reveal>
          <p className={styles.label}>Why people write to us</p>
          <h2 id="why-title">The price is rarely the problem. <em>Choosing blind is.</em></h2>
        </header>
        <OfferScan />
      </section>

      <section className={styles.quote} id="quote" aria-labelledby="quote-title">
        <div className={`${styles.wrap} ${styles.quoteGrid}`}>
          <div data-reveal>
            <p className={styles.label}>Already have an offer?</p>
            <h2 id="quote-title">Send it to us. <em>We read it for free.</em></h2>
            <p className={styles.quoteLede}>Paste the offer a clinic sent you. Within one working day a person writes back with three things.</p>
            <ol className={styles.quoteGets}>
              <li><b>What is missing</b><span>The lines a complete offer should have, and yours does not.</span></li>
              <li><b>What is unclear</b><span>Words such as “all inclusive” and “guarantee”, turned into plain questions.</span></li>
              <li><b>What to ask in writing</b><span>Three questions to send back before you pay any deposit.</span></li>
            </ol>
            <p className={styles.quoteSafe}>Please leave out medical reports, photos and ID numbers. The price and what it says is included are enough. We use the text only to answer you. This is a reading of an offer, not medical advice.</p>
          </div>
          <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
            <AdvisorForm compact listen={false} page="/#quote" context="Quote review request" title="Send the offer you received" sub="Free. A written reading within one working day." noteLabel="Paste the offer: the price and what it says is included" noteRows={6} noteMax={700} submitLabel="Read my offer" />
          </div>
        </div>
      </section>

      <section className={styles.one} id="about" aria-labelledby="about-title">
        <HeroLoop name="golden-horn" className={styles.oneFilm} />
        <div className={styles.oneShade} />
        <div className={`${styles.wrap} ${styles.oneInner}`}>
          <p className={styles.label} data-reveal>Who we are</p>
          <h2 id="about-title" data-reveal>We work for one side. <em>Yours.</em></h2>
          <p className={styles.oneLede} data-reveal>Itinerary of Türkiye is a small advisory team in Istanbul. We research clinics, hotels and tables against published checks, plan the visit around your dates, and stay with you in your own language while you are here.</p>

          <div className={styles.flow} data-reveal role="img" aria-label="You pay us one written fee. You pay clinics, hotels and restaurants directly. They pay us nothing.">
            <p className={styles.flowBridge}><span>Treatment, hotel and tables: paid by you, directly to them</span></p>
            <div className={styles.flowNode}><b>You</b><span>The only one who pays us</span></div>
            <div className={`${styles.flowLink} ${styles.flowYes}`}><span>One written fee</span><i /></div>
            <div className={`${styles.flowNode} ${styles.flowUs}`}><b>ITO</b><span>Your advisor</span></div>
            <div className={`${styles.flowLink} ${styles.flowNo}`}><span>No commission. No listing fee.</span><i /></div>
            <div className={styles.flowNode}><b>Clinics, hotels, tables</b><span>Cannot buy a place</span></div>
          </div>
          <p className={styles.oneNote} data-reveal>That is why a place can leave the ITO List the day it stops passing, and why we can tell you when we are not the right help.</p>
          <p className={styles.oneCheck} data-reveal>Check us yourself. We do not publish testimonials we cannot trace, so here is what can be counted.</p>
          <dl className={`${styles.proof} ${styles.oneProof}`} id="proof">
            {proof.map((item, index) => (
              <div key={item.label} data-reveal style={{ '--d': `${index * 90}ms` } as React.CSSProperties}>
                <dt><span data-count={item.count} data-suffix={item.suffix}>{item.count}{item.suffix}</span></dt>
                <dd><b>{item.label}</b>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.checksSection} id="method" aria-labelledby="method-title">
        <Checks groups={checkGroups} />
        <div className={styles.out} id="left-out">
          <div className={`${styles.wrap} ${styles.outGrid}`}>
            <header data-reveal>
              <p className={styles.label}>Not on the list</p>
              <h3>A list is defined by <em>what it leaves out.</em></h3>
              <p>We do not name the places we pass over. We do publish why. These are the reasons a clinic does not reach the ITO List, however well it advertises.</p>
              <p className={styles.outCount}><b>So far: {totals.examined} places examined.</b> {totals.onList} on the ITO List, {totals.reviewed} shown as Reviewed with their open questions, {totals.pending} still being read, {totals.out} left out. Updated {formatChecked(scan.updatedISO)}.</p>
            {outReasons.length ? <p className={styles.outReal}>Left out so far: {outReasons.map((item) => `${item.reason} (${item.count})`).join('; ')}.</p> : null}
            </header>
            <ol className={styles.outList}>
              {leftOut.map((item, index) => (
                <li key={item.reason} data-reveal style={{ '--d': `${index * 60}ms` } as React.CSSProperties}>
                  <strong>{item.reason}</strong>
                  <span>{item.note}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.duelSection} id="selection" aria-labelledby="selection-title">
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>The ITO List</p>
              <h2 id="selection-title">Compare before <em>you commit.</em></h2>
            </div>
            <p>Pick two places and read how each answers the same entry questions. The full comparison opens on its own page.</p>
          </header>
          <div data-reveal><ListDuel groups={duelGroups} brief /></div>
        </div>
      </section>

      <section className={styles.call} id="call" aria-labelledby="call-title">
        <div className={styles.wrap}>
          <header className={styles.callHead} data-reveal>
            <p className={styles.label}>Prefer to talk first?</p>
            <h2 id="call-title">Fifteen minutes. <em>A person, on video.</em></h2>
            <p>An advisor in Istanbul calls you at a time that works where you live. Free, and not a sales call.</p>
            <div className={styles.callActions}>
              <a className={`${styles.button} ${styles.buttonLight}`} href="#call-form">Request a call<span aria-hidden="true">→</span></a>
              <a className={`${styles.button} ${styles.buttonGhost}`} href="#steps">See what happens after</a>
            </div>
          </header>

          <div className={styles.callFan} aria-hidden="true" data-reveal>
            <div className={styles.callCard}>
              <span>01</span>
              <b>You speak to an advisor, in English</b>
              <i>Not a form, not a bot. A person who knows the places.</i>
            </div>
            <div className={`${styles.callCard} ${styles.callScreen}`}>
              <HeroLoop name="call" />
              <span className={styles.callLive}><i />On the call · 15 min</span>
              <span className={styles.callPip}><b>ITO</b>Advisor, Istanbul</span>
            </div>
            <div className={styles.callCard}>
              <span>03</span>
              <b>Nothing to pay and nothing to sign</b>
              <i>We answer what we can and say what we cannot.</i>
            </div>
          </div>

          <ul className={styles.callPoints}>
            <li>You speak to an advisor, in English</li>
            <li>We answer what we can and say what we cannot</li>
            <li>Nothing to pay and nothing to sign</li>
          </ul>

          <div className={styles.callForm} id="call-form" data-reveal>
            <AdvisorForm compact listen={false} page="/#call" context="15-minute video call request" title="Ask for a 15-minute call" sub="Free. We reply within one working day with a time." noteLabel="Good days and times for you, and your time zone" noteRows={3} submitLabel="Request a call" />
          </div>
        </div>
      </section>

      <section className={styles.deckScene} id="steps" aria-labelledby="steps-title" data-scene>
        <div className={styles.deckPin}>
          <div className={`${styles.wrap} ${styles.deckGrid}`}>
            <header>
              <p className={styles.label}>How it works</p>
              <h2 id="steps-title">Four steps. <em>No commitment in the first two.</em></h2>
              <p>You always know what happens next, what it costs and who is responsible for it.</p>
              <div className={styles.deckRail} aria-hidden="true">{steps.map((step, index) => <i key={step.title} style={{ '--i': index } as React.CSSProperties} />)}</div>
            </header>
            <ol className={styles.deck}>
              {steps.map((step, index) => (
                <li key={step.title} style={{ '--i': index } as React.CSSProperties}>
                  <span className={styles.deckNo}>{index + 1}</span>
                  <small>{step.cost}</small>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <p className={styles.deckGet}>{step.get}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="service" aria-labelledby="service-title" style={{ paddingBottom: 0 }}>
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>Three ways to travel with us</p>
              <h2 id="service-title">Same destination. <em>You choose the cabin.</em></h2>
            </div>
            <p>The clinics and places are the same at every level. What changes is how much of the trip is already taken care of when you land.</p>
          </header>
          <div data-reveal><Levels /></div>
        </div>
        <div className={styles.fitGap} />
        <div className={styles.fit} id="fit">
          <Image src="/images/istanbul/golden-horn-rooftops.jpg" alt="" fill sizes="100vw" />
          <div className={`${styles.wrap} ${styles.fitGrid}`}>
            <div data-reveal>
              <p className={styles.label}>Not sure which level?</p>
              <h3>Sixty seconds. <em>Four questions.</em></h3>
              <p>Answer them and we show the level that fits and the first step to take. Nothing is sent until you choose to send it.</p>
            </div>
            <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}><FitQuiz /></div>
          </div>
        </div>
      </section>

      <section className={styles.week} id="week" aria-labelledby="week-title">
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>A week as our guest, from the US, the UK or Canada</p>
              <h2 id="week-title">From the arrivals hall <em>to your own front door.</em></h2>
            </div>
            <p><span className={styles.sampleFlag}>Illustrative</span> A hair restoration week at the Private level, as we plan it. Real guest stories will replace this once our first guests have travelled.</p>
          </header>
        </div>
        <ol className={styles.weekRail}>
          {week.map((item) => (
            <li key={item.day}>
              <figure><Image src={item.image} alt="" fill sizes="(max-width: 640px) 72vw, 340px" /></figure>
              <p className={styles.weekDay}>{item.day}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <div className={`${styles.wrap} ${styles.weekFrom}`} id="abroad">
          <h3 data-reveal>Far enough to matter. <em>Close enough to plan.</em></h3>
          <div className={styles.originsPanel} data-reveal>
            <Image src="/images/home/kadikoy-ferry-pier.webp" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" />
            <ul className={styles.origins}>
              {origins.map((origin) => (
                <li key={origin.city}>
                  <p>{origin.city} <span aria-hidden="true">→</span> Istanbul</p>
                  <strong><span data-count={origin.hours}>{origin.hours}</span><small> h</small></strong>
                  <span>{origin.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <ul className={styles.assure}>
            {assurances.map((item, index) => (
              <li key={item.title} data-reveal style={{ '--d': `${index * 70}ms` } as React.CSSProperties}><b>{item.title}</b><span>{item.text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="cities" aria-labelledby="cities-title">
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>Cities</p>
              <h2 id="cities-title">Start with <em>a place.</em></h2>
            </div>
            <p>Each city page tells the place in pictures, then gives you plans for one, three and seven days: what to do and what to eat.</p>
          </header>
        </div>
        <div className={styles.rail} data-drift>
          {cities.map((city, index) => (
            <Link key={city.name} className={styles.city} href={city.href} prefetch={false}>
              <Image src={city.image} alt="" fill sizes="(max-width: 640px) 78vw, 380px" />
              <span className={styles.cityNo}>0{index + 1}</span>
              <span className={styles.cityText}><strong>{city.name}</strong><span>{city.line}</span></span>
            </Link>
          ))}
        </div>
        <div className={styles.wrap}>
          <p className={styles.railHint}>The row moves on its own. Hover, touch or drag to take over.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.guides}`} id="travel-answers" aria-labelledby="guides-title">
        <div className={styles.wrap}>
          <header className={styles.head} id="first-visit" data-reveal>
            <div>
              <p className={styles.label}>Guides</p>
              <h2 id="guides-title">Research before <em>you decide.</em></h2>
            </div>
            <form className={styles.guideSearch} method="get" action="/blog" role="search" aria-label="Find a Türkiye guide">
              <label htmlFor="home-guide-search">Search travel and health guides</label>
              <div>
                <input id="home-guide-search" name="q" type="search" placeholder="City or question" maxLength={160} />
                <button className={styles.button} type="submit">Search</button>
              </div>
            </form>
          </header>
          <nav className={styles.guideLinks} aria-label="Most used guides">
            {essentials.map((item) => <Link key={item.href} href={item.href} prefetch={false}>{item.label}<span aria-hidden="true">→</span></Link>)}
          </nav>
          <div className={styles.guideGroups}>
            {homeTaskGroups.map((group) => (
              <details key={group.id}>
                <summary>{group.title}</summary>
                <ul>{group.links.map((link) => <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}</Link></li>)}</ul>
              </details>
            ))}
          </div>
          <nav className={styles.guideTopics} aria-label="Guides by topic">
            <Link href="/blog" prefetch={false}>All guides</Link>
            {GUIDE_TOPICS.map((topic) => <Link key={topic.id} href={guideListingHref({ topic: topic.id })} prefetch={false}>{topic.label}</Link>)}
          </nav>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="advisor" aria-labelledby="advisor-title">
        <span id="contact" />
        <span id="trip-enquiry" />
        <div className={`${styles.wrap} ${styles.advisor}`}>
          <div data-reveal>
            <p className={styles.label}>Talk to an advisor</p>
            <h2 id="advisor-title">Tell us the dates. <em>We tell you what is realistic.</em></h2>
            <p style={{ color: 'rgb(255 255 255 / 0.8)' }}>The first reply is free and comes from a person. If we are not the right help, we will say so.</p>
            <ol className={styles.afterSend}>
              {after.map((item, index) => <li key={item} style={{ '--i': index } as React.CSSProperties}><b>{index + 1}</b>{item}</li>)}
            </ol>
          </div>
          <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}><AdvisorForm page="/" /></div>
        </div>
      </section>
    </Shell>
  );
}
