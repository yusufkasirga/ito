import type { Metadata } from 'next';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import FilmGallery from '@/app/components/home/FilmGallery';
import HealthGuideVisual from '@/app/components/home/HealthGuideVisual';
import HomeArrow from '@/app/components/home/HomeArrow';
import HomeExperienceRail from '@/app/components/home/HomeExperienceRail';
import HomeFooter from '@/app/components/home/HomeFooter';
import HomeGuideHighlights from '@/app/components/home/HomeGuideHighlights';
import HomeItineraryPreview, { type ItineraryDay } from '@/app/components/home/HomeItineraryPreview';
import { HomeJourneyExamples, HomeJourneyFlow, HomeJourneyForm, HomeJourneyStyleLink } from '@/app/components/home/HomeJourneyFlow';
import { ferryPierCredit } from '@/app/components/home/home-journey-examples';
import HomeSectionLink from '@/app/components/home/HomeSectionLink';
import { SITE_URL, whatsAppUrl } from '@/lib/config';
import { GUIDE_TOPICS, guideListingHref } from '@/lib/guide-topics';
import { homeAlternates } from '@/lib/site-seo';
import { homeTaskGroups } from '@/lib/home-task-links';
import styles from '@/app/Home.module.css';

const title = 'Itinerary of Türkiye | Private Trip Planning from Istanbul';
const description = 'Plan a private trip to Türkiye with our Istanbul-based team. Compare routes and places to stay, explore a sample journey and agree a clear planning fee.';
const coastImage = '/images/dest/kas.jpg';
const mobileCoast = {
  media: '(max-width: 720px)',
  type: 'image/avif',
  sizes: 'calc(100vw - 28px)',
  srcSet: '/images/home/kas-harbour-480.avif 480w, /images/home/kas-harbour-768.avif 768w, /images/home/kas-harbour-1152.avif 1152w',
};
const { props: coastPhoto } = getImageProps({
  src: coastImage,
  alt: 'Sailboats in the turquoise harbour of Kaş on the Lycian coast',
  fill: true,
  sizes: '(max-width: 720px) calc(100vw - 28px), (max-width: 1560px) 69vw, 1050px',
  fetchPriority: 'high',
  loading: 'eager',
});

export const metadata: Metadata = {
  title,
  description,
  alternates: homeAlternates,
  openGraph: { title, description, url: SITE_URL + '/', type: 'website', locale: 'en_US', images: [coastImage] },
};

const travelStyles = [
  {
    id: 'culture',
    title: 'Culture & city life',
    image: '/images/home/galata-tower.jpg',
    alt: 'Galata Tower among the roofs of Istanbul',
    fit: 'For travellers who enjoy history and everyday city life.',
    why: 'Pair a museum morning with a neighbourhood walk, so the day has time for both.',
    tradeoff: 'Choose a shorter route if hills or long walks are a concern.',
    guide: '/blog/balat-fener-istanbul-guide',
    guideLabel: 'Explore Balat and Fener',
    action: 'See the Istanbul culture example',
  },
  {
    id: 'food',
    title: 'Food & local experiences',
    image: '/images/home/turkish-breakfast.jpg',
    alt: 'A Turkish breakfast table with olives, eggs, cheeses and bread',
    fit: 'For travellers who make time for markets and long meals.',
    why: 'Build around a neighbourhood and one good meal to spend more time at the table.',
    tradeoff: 'Allow extra time to check dietary needs with each venue.',
    guide: '/blog/istanbul-food-guide',
    guideLabel: 'Explore Istanbul through food',
    action: 'See the Istanbul food example',
  },
  {
    id: 'coast',
    title: 'Coast & slower journeys',
    image: '/images/dest/datca.jpg',
    alt: 'A wooden sailboat in a quiet cove off Datça',
    fit: 'For travellers who want a seaside base and open afternoons.',
    why: 'Staying in one place makes it easier to leave room for a swim or a longer lunch.',
    tradeoff: 'If you have a short stay, consider a base with an easier airport journey.',
    guide: '/blog/datca-knidos-guide',
    guideLabel: 'Explore Datça and Knidos',
    action: 'See the Kaş coast example',
  },
] as const;

const sampleDays: readonly [ItineraryDay, ItineraryDay, ItineraryDay] = [
  {
    area: 'Sultanahmet',
    mapLabel: 'Sultanahmet',
    plan: 'Topkapı Palace, Hagia Sophia and the Blue Mosque.',
    transport: 'Mostly on foot',
    pace: 'One neighbourhood at a time',
    reason: 'The old-city sights are close together, so we can spend most of the day exploring on foot and leave time for breaks.',
    adaptation: 'Choose one major visit if you prefer a shorter day, with time for the square and a café stop.',
    image: '/images/heritage-bluemosque-800x1000.jpg',
    alt: 'The Blue Mosque and its minarets in Sultanahmet',
  },
  {
    area: 'Galata & the Bosphorus',
    mapLabel: 'Galata',
    plan: 'Explore Galata, then continue to the Karaköy waterfront.',
    transport: 'Walking and an optional boat ride',
    pace: 'A flexible afternoon',
    reason: 'Galata gives you a neighbourhood to explore before deciding between time by the water and a boat ride.',
    adaptation: 'Start at the waterfront for a gentler walk, or stay on shore if the weather changes.',
    image: '/images/home/galata-route.webp',
    alt: 'An aerial view of Galata Tower and the surrounding streets in Istanbul',
  },
  {
    area: 'Kadıköy & Moda',
    mapLabel: 'Kadıköy',
    plan: 'Cross by ferry for the market and a walk along the Moda waterfront.',
    transport: 'Ferry and walking',
    pace: 'Room for a long lunch',
    reason: 'The ferry is part of the experience, and the market and waterfront make a day worth spending on the Asian side.',
    adaptation: 'Plan around a single market or lunch stop for less walking, and check ferry conditions on the day.',
    image: '/images/home/kadikoy-ferry-pier.webp',
    alt: 'The old Kadıköy ferry pier seen from the water',
    credit: ferryPierCredit,
  },
];

const essentials = [
  { label: 'Visa & entry', href: 'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa' },
  { label: 'Istanbul transport', href: '/blog/istanbul-public-transport-tourist-guide' },
  { label: 'Trip costs', href: '/blog/turkey-trip-cost-2026' },
  { label: 'Where to stay', href: '/blog/where-to-stay-in-istanbul' },
  { label: 'SIM & internet', href: '/blog/turkiye-mobile-data-sim-esim-visitors' },
  { label: 'Urgent help', href: '/urgent-help' },
];

const healthLinks = [
  { label: 'Check a clinic or provider', href: '/blog/verify-clinic-in-turkey' },
  { label: 'Read an itemised treatment quote', href: '/services/reading-medical-quote-turkey' },
  { label: 'Plan follow-up before you travel', href: '/blog/medical-aftercare-abroad-turkey' },
];

export default function Home() {
  const whatsapp = whatsAppUrl();

  return (
    <div className={styles.home} id="top">
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <SiteHeader planningLink={{ href: '/#contact', label: 'Plan with ITO' }} />
      <main id="main-content" tabIndex={-1}>
        <HomeJourneyFlow>
          <section className={styles.hero} aria-labelledby="home-title">
            <link rel="preload" as="image" media={mobileCoast.media} type={mobileCoast.type} imageSrcSet={mobileCoast.srcSet} imageSizes={mobileCoast.sizes} fetchPriority="high" />
            <link rel="preload" as="image" media="(width > 720px)" imageSrcSet={coastPhoto.srcSet} imageSizes={coastPhoto.sizes} fetchPriority="high" />
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Independent travel planning · Based in Istanbul</p>
              <h1 id="home-title">Türkiye, <span>thoughtfully planned</span> <em>around you.</em></h1>
              <p className={styles.heroDescription}>Tell us what brings you here. Our Istanbul-based team helps shape your route, compare places to stay and plan the details around your interests, pace and priorities.</p>
              <div className={styles.heroActions}>
                <HomeSectionLink className={styles.button} targetId="contact">Plan with our team<span aria-hidden="true"><HomeArrow /></span></HomeSectionLink>
                <HomeSectionLink className={styles.textLink} targetId="sample-itinerary">Explore a sample journey<span aria-hidden="true"><HomeArrow /></span></HomeSectionLink>
              </div>
              <p className={styles.heroTrust}>Personal advice · Clear planning fees · No provider commissions</p>
            </div>
            <figure className={styles.heroImage}>
              <picture>
                <source {...mobileCoast} />
                <img {...coastPhoto} alt={coastPhoto.alt} />
              </picture>
              <figcaption>
                <span>Kaş, Lycian Coast</span>
                <HomeSectionLink targetId="ito-film">Watch the Türkiye film<span aria-hidden="true"><HomeArrow /></span></HomeSectionLink>
              </figcaption>
            </figure>
          </section>

          <nav className={styles.guideShortcuts} aria-label="Travel and health resources">
            <HomeSectionLink targetId="travel-answers">Find travel guides<span aria-hidden="true"><HomeArrow /></span></HomeSectionLink>
            <HomeSectionLink targetId="health">Health travel information<span aria-hidden="true"><HomeArrow /></span></HomeSectionLink>
          </nav>

          <section className={styles.section} id="experiences" aria-labelledby="experiences-title" tabIndex={-1}>
            <header className={styles.sectionHead} id="tourism" tabIndex={-1}>
              <div>
                <p className={styles.eyebrow}>Find your way to travel</p>
                <h2 id="experiences-title">Start with what <em>you love.</em></h2>
              </div>
              <p>Tell us what you’d like to spend more time doing. We’ll use that to shape the route, where you stay and how much to fit into a day.</p>
            </header>

            <HomeExperienceRail>
              <div className={styles.experienceGrid}>
                {travelStyles.map((item) => (
                  <article className={styles.experience} id={'experience-' + item.id} tabIndex={-1} key={item.id}>
                    <Link className={styles.experiencePhoto} href={item.guide} prefetch={false} aria-label={item.guideLabel}>
                      <Image src={item.image} alt={item.alt} fill sizes="(max-width: 720px) calc(100vw - 36px), (max-width: 1550px) 34vw, 478px" />
                      <span aria-hidden="true"><HomeArrow /></span>
                    </Link>
                    <div className={styles.experienceCopy}>
                      <h3>{item.title}</h3>
                      <p className={styles.experienceFit}>{item.fit}</p>
                      <p>{item.why} {item.tradeoff}</p>
                      <HomeJourneyStyleLink style={item.id} className={styles.textLink}>{item.action}<span aria-hidden="true"><HomeArrow /></span></HomeJourneyStyleLink>
                    </div>
                  </article>
                ))}
              </div>
            </HomeExperienceRail>
          </section>

          <section className={styles.sample} id="sample-itinerary" aria-labelledby="sample-itinerary-title" tabIndex={-1}>
            <div className={styles.section}>
              <header className={styles.sectionHead}>
                <div>
                  <p className={styles.eyebrow}>Sample journeys</p>
                  <h2 id="sample-itinerary-title">See how a trip <em>takes shape.</em></h2>
                </div>
                <p>Choose what you’d like to spend time doing. See how that changes the route, the pace and where you stay.</p>
              </header>
              <HomeJourneyExamples
                cultureStory={<HomeItineraryPreview days={sampleDays} />}
                buttonClass={styles.button}
                linkClass={styles.textLink}
              />
            </div>
          </section>

          <section className={styles.section} id="meet-ito" aria-labelledby="team-intro-title">
            <div className={styles.team}>
              <figure className={styles.teamPhoto}>
                <Image src="/images/dest/istanbul.jpg" alt="The Süleymaniye Mosque and the Istanbul skyline at sunset" fill sizes="(max-width: 720px) calc(100vw - 36px), (max-width: 1550px) 49vw, 720px" />
                <figcaption>Istanbul, where ITO is based</figcaption>
              </figure>
              <div className={styles.teamCopy}>
                <p className={styles.eyebrow}>The team behind your journey</p>
                <h2 id="team-intro-title">We plan from <em>Istanbul.</em></h2>
                <h3>Why we plan this way</h3>
                <p>When you get in touch, our local team starts by asking what matters to you. We explain why a route or a place to stay might suit your trip, and what you’d gain by choosing another option.</p>
                <div className={styles.inlineLinks}>
                  <Link className={styles.textLink} href="/about" prefetch={false}>Get to know ITO<span aria-hidden="true"><HomeArrow /></span></Link>
                  <Link className={styles.textLink} href="/standard" prefetch={false}>How we assess options<span aria-hidden="true"><HomeArrow /></span></Link>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.agreement} id="how-it-works" aria-labelledby="agreement-title">
            <div className={styles.section}>
              <header className={styles.sectionHead}>
                <div>
                  <p className={styles.eyebrow}>Working with ITO</p>
                  <h2 id="agreement-title">Know what you’ll get, <em>and what it costs.</em></h2>
                </div>
                <p>You pay ITO for the planning you commission. We receive no provider commissions.</p>
              </header>
              <div className={styles.agreementGrid}>
                <ol className={styles.process}>
                  <li><div><h3>Tell us about your trip</h3><p>Share your dates, who is travelling and what you want to make time for.</p></div></li>
                  <li><div><h3>Compare your options</h3><p>Discuss the route, pace and places to stay, and choose which arrangements you’d like help with.</p></div></li>
                  <li><div><h3>Agree the work in writing</h3><p>We agree the scope, responsibilities and fee before paid work begins. Provider costs and terms are separate.</p></div></li>
                </ol>
                <div className={styles.deliverable}>
                  <h3>What a planning brief can include</h3>
                  <dl>
                    <div><dt>Route and pace</dt><dd>A suggested sequence of stops and where to allow time between them.</dd></div>
                    <div><dt>Choices to compare</dt><dd>Where to stay, how to get around and what still needs confirmation.</dd></div>
                    <div><dt>Your next decisions</dt><dd>What you want to arrange and where ITO can help under the agreed scope.</dd></div>
                  </dl>
                  <Link className={styles.textLink} href="/services/tourism#example-plan" prefetch={false}>View an example brief<span aria-hidden="true"><HomeArrow /></span></Link>
                </div>
              </div>
              <Link className={styles.button} href="/how-we-work#service-fee" prefetch={false}>How the service fee works<span aria-hidden="true"><HomeArrow /></span></Link>
            </div>
          </section>

          <section className={styles.contact} id="contact" aria-labelledby="home-contact-title" tabIndex={-1}>
            <figure className={styles.contactImage} aria-hidden="true">
              <Image src="/images/dest/antalya.jpg" alt="" fill sizes="100vw" />
            </figure>
            <div className={styles.contactInner}>
              <div className={styles.contactCopy}>
                <p className={styles.eyebrow}>Private trip planning</p>
                <h2 id="home-contact-title">Tell us what brings <em>you to Türkiye.</em></h2>
                <h3>What happens after you write?</h3>
                <p>Our team uses your message to understand your priorities and discuss where planning support would help. We agree the scope and service fee together before paid work starts.</p>
                <div className={styles.inlineLinks}>
                  <a className={styles.textLink} href="mailto:info@itineraryofturkiye.com">Email ITO<span aria-hidden="true"><HomeArrow /></span></a>
                  {whatsapp.startsWith('https:') && <a className={styles.textLink} href={whatsapp}>Message us on WhatsApp<span aria-hidden="true"><HomeArrow /></span></a>}
                </div>
              </div>
              <div className={styles.contactForm} id="trip-enquiry" tabIndex={-1}>
                <p className={styles.formNote}>Your message starts a conversation. We agree any planning fee in writing before paid work begins.</p>
                <HomeJourneyForm />
              </div>
            </div>
          </section>
          <section className={styles.guideBand} id="travel-answers" aria-labelledby="travel-answers-title" tabIndex={-1}>
            <div className={styles.section}>
              <header className={styles.sectionHead} id="first-visit" tabIndex={-1}>
                <div>
                  <p className={styles.eyebrow}>The ITO guides</p>
                  <h2 id="travel-answers-title">Research before <em>you decide.</em></h2>
                </div>
                <Link className={styles.textLink} href="/blog" prefetch={false}>Browse all guides<span aria-hidden="true"><HomeArrow /></span></Link>
              </header>
              <form className={styles.search} method="get" action="/blog" role="search" aria-label="Find a Türkiye guide">
                <label htmlFor="home-guide-search">Search travel and health guides</label>
                <div className={styles.searchControls}>
                  <input id="home-guide-search" name="q" type="search" placeholder="City or question" maxLength={160} />
                  <button className={styles.button} type="submit">Search</button>
                </div>
              </form>
              <nav className={styles.essentials} aria-label="Travel essentials">
                {essentials.map((item) => <Link href={item.href} key={item.href} prefetch={false}>{item.label}<span aria-hidden="true"><HomeArrow /></span></Link>)}
              </nav>
              <HomeGuideHighlights />
              <div className={styles.taskGrid}>
                {homeTaskGroups.filter((group) => group.id !== 'health-travel-information').map((group) => (
                  <details key={group.id} className={styles.taskGroup}>
                    <summary>{group.title}</summary>
                    <ul>
                      {group.links.map((link) => (
                        <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}<span aria-hidden="true"><HomeArrow /></span></Link></li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
              <div className={styles.guideDirectory} id="journal">
                <h3 id="guide-categories-title">Browse by topic</h3>
                <nav className={styles.categoryList} aria-labelledby="guide-categories-title">
                  {GUIDE_TOPICS.map((topic) => <Link href={guideListingHref({ topic: topic.id })} key={topic.id} prefetch={false}>{topic.label}<span aria-hidden="true"><HomeArrow /></span></Link>)}
                </nav>
                <div className={styles.inlineLinks}>
                  <Link className={styles.textLink} href="/blog?collection=references" prefetch={false}>Browse reference articles<span aria-hidden="true"><HomeArrow /></span></Link>
                  <Link className={styles.textLink} href="/editorial-policy" prefetch={false}>How we review guides<span aria-hidden="true"><HomeArrow /></span></Link>
                </div>
              </div>
              <aside className={styles.health} id="health" aria-labelledby="health-title" tabIndex={-1}>
                <div className={styles.healthVisual} aria-hidden="true"><HealthGuideVisual /></div>
                <div className={styles.healthCopy}>
                  <p className={styles.eyebrow}>General information</p>
                  <h3 id="health-title">Health travel guides</h3>
                  <p>Use these guides to prepare questions for your licensed provider, check official registers and understand written quotes before deciding.</p>
                  <ul aria-label="Health travel resources">
                    {healthLinks.map((link) => <li key={link.href}><Link className={styles.textLink} href={link.href} prefetch={false}>{link.label}<span aria-hidden="true"><HomeArrow /></span></Link></li>)}
                  </ul>
                  <Link className={styles.button} href="/services/medical-tourism" prefetch={false}>Explore health travel information<span aria-hidden="true"><HomeArrow /></span></Link>
                </div>
              </aside>
            </div>
          </section>

          <FilmGallery />

        </HomeJourneyFlow>
      </main>
      <HomeFooter />
    </div>
  );
}
