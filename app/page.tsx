import type { Metadata } from 'next';
import Image, { getImageProps } from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import FilmGallery from '@/app/components/home/FilmGallery';
import HomeFooter from '@/app/components/home/HomeFooter';
import HomeArrow from '@/app/components/home/HomeArrow';
import HomeSectionLink from '@/app/components/home/HomeSectionLink';
import HomeHeroScenes from '@/app/components/home/HomeHeroScenes';
import HealthGuideVisual from '@/app/components/home/HealthGuideVisual';
import HomeGuideHighlights from '@/app/components/home/HomeGuideHighlights';
import HomeItineraryPreview, { type ItineraryDay } from '@/app/components/home/HomeItineraryPreview';
import { SITE_URL } from '@/lib/config';
import { GUIDE_TOPICS, guideListingHref } from '@/lib/guide-topics';
import { homeAlternates } from '@/lib/site-seo';
import { homeTaskGroups } from '@/lib/home-task-links';
import styles from '@/app/Home.module.css';

const title = 'Itinerary of Türkiye | Travel Guides and Personal Planning';
const description = 'Plan your first visit to Türkiye, explore travel and health guides, or get help with a private itinerary.';

export const metadata: Metadata = {
  title,
  description,
  alternates: homeAlternates,
  openGraph: { title, description, url: `${SITE_URL}/`, type: 'website', locale: 'en_US', images: ['/images/hero-poster-1920x1080.jpg'] },
};

const essentials = [
  { label: 'Visa & entry', description: 'Official rules by passport', href: 'https://www.mfa.gov.tr/visa-information-for-foreigners.en.mfa' },
  { label: 'Istanbul transport', description: 'Metro, trams and ferries', href: '/blog/istanbul-public-transport-tourist-guide' },
  { label: 'Trip costs', description: 'A one-week budget example', href: '/blog/turkey-trip-cost-2026' },
  { label: 'Where to stay', description: 'Istanbul neighbourhoods', href: '/blog/where-to-stay-in-istanbul' },
  { label: 'SIM & internet', description: 'Stay connected on arrival', href: '/blog/turkiye-mobile-data-sim-esim-visitors' },
  { label: 'Urgent help', description: 'Emergency and consular contacts', href: '/urgent-help' },
];

const starterRoutes = [
  { duration: '3 days', title: 'Istanbul', detail: 'Old city, ferries and neighbourhoods', href: '/blog/3-days-in-istanbul-itinerary' },
  { duration: '5 days', title: 'Istanbul and one more region', detail: 'A short trip with two bases', href: '/blog/5-day-turkey-itinerary' },
  { duration: '7 days', title: 'Istanbul, Cappadocia and Ephesus', detail: 'Three stops in one week', href: '/blog/7-day-turkey-itinerary' },
  { duration: '10 days', title: 'The classic route at a slower pace', detail: 'More time between travel days', href: '/blog/10-day-turkey-itinerary' },
];

const planningPaths = [
  {
    id: 'tourism',
    title: 'A private journey',
    image: '/images/dest/datca.jpg',
    description: 'Tell us your dates, interests and pace. A written brief can bring together a route, stay options and the arrangements you want help with.',
    links: [
      { label: 'See a sample private plan', href: '/services/tourism#example-plan' },
      { label: 'Understand the service fee', href: '/how-we-work#service-fee' },
      { label: 'Discuss a private trip', href: '/services/tourism#enquire' },
    ],
  },
  {
    id: 'health',
    title: 'Health travel guides',
    description: 'Before you commit, check provider credentials, ask for an itemised quote and confirm who will handle follow-up back home.',
    links: [
      { label: 'Open official provider directories', href: '/services/medical-tourism#enquire' },
      { label: 'Check a clinic or provider', href: '/blog/verify-clinic-in-turkey' },
      { label: 'Read a written treatment quote', href: '/services/reading-medical-quote-turkey' },
      { label: 'Plan follow-up before you travel', href: '/blog/medical-aftercare-abroad-turkey' },
    ],
  },
];

const sampleDays: readonly [ItineraryDay, ItineraryDay, ItineraryDay] = [
  {
    area: 'Sultanahmet',
    mapLabel: 'Sultanahmet',
    plan: 'Topkapı Palace, Hagia Sophia and the Blue Mosque.',
    transport: 'Mostly on foot',
    image: '/images/heritage-bluemosque-800x1000.jpg',
    alt: 'The Blue Mosque and its minarets in Sultanahmet',
  },
  {
    area: 'Galata & the Bosphorus',
    mapLabel: 'Galata',
    plan: 'Walk down to Karaköy, then take a cruise or stay by the waterfront.',
    transport: 'Walking and an optional boat ride',
    image: '/images/home/galata-route.webp',
    alt: 'An aerial view of Galata Tower and the surrounding streets in Istanbul',
  },
  {
    area: 'Kadıköy & Moda',
    mapLabel: 'Kadıköy',
    plan: 'Take the ferry across for the market and a waterfront walk.',
    transport: 'Ferry and walking',
    image: '/images/home/kadikoy-ferry-pier.webp',
    alt: 'The old Kadıköy ferry pier seen from the water',
    credit: { name: 'CeeGee', source: 'https://commons.wikimedia.org/wiki/File:Kad%C4%B1k%C3%B6yOldFerryPier.jpg', license: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  },
];

const featuredDestinations = [
  { slug: 'istanbul', name: 'Istanbul', region: 'Marmara', image: '/images/home/galata-tower.jpg', description: 'A city break for museums, markets and days that move between neighbourhoods by ferry.' },
  { slug: 'cappadocia', name: 'Cappadocia', region: 'Central Anatolia', image: '/images/dest/cappadocia.jpg', description: 'Valley walks, rock-cut churches and early mornings outdoors.' },
  {
    slug: 'antalya', name: 'Antalya', region: 'Mediterranean', image: '/images/home/antalya-konyaalti.webp', description: 'Coastal days, an old harbour and ancient sites within reach.',
    credit: { name: 'MrEfeS', source: 'https://commons.wikimedia.org/wiki/File:Konyaalt%C4%B1_Beach.jpg', license: 'https://creativecommons.org/licenses/by-sa/4.0/' },
  },
];

const mobileHero = {
  media: '(max-width: 760px)',
  type: 'image/avif',
  sizes: 'calc(100vw - 36px)',
  srcSet: '/images/home/istanbul-dusk-mobile-480.avif 480w, /images/home/istanbul-dusk-mobile-768.avif 768w, /images/home/istanbul-dusk-mobile-1152.avif 1152w',
};

const openingPhotoSizes = '(max-width: 760px) calc(100vw - 36px), (max-width: 1080px) calc(56vw - 42px), (max-width: 1432px) calc(56vw - 65px), 738px';

const { props: { alt: heroAlt, ...heroImage } } = getImageProps({
  src: '/images/dest/istanbul.jpg',
  alt: 'The Istanbul skyline and mosque minarets against an orange sunset',
  fill: true,
  sizes: openingPhotoSizes,
  fetchPriority: 'high',
  loading: 'eager',
});

export default function Home() {
  return (
    <div className={styles.home} id="top">
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <SiteHeader showDesktopContact={false} />
      <main id="main-content" tabIndex={-1}>
        <div className={styles.opening}>
          <section className={styles.hero} aria-labelledby="home-title">
            <link
              rel="preload"
              as="image"
              media={mobileHero.media}
              type={mobileHero.type}
              imageSrcSet={mobileHero.srcSet}
              imageSizes={mobileHero.sizes}
              fetchPriority="high"
            />
            <link
              rel="preload"
              as="image"
              media="(width > 760px)"
              imageSrcSet={heroImage.srcSet}
              imageSizes={heroImage.sizes}
              fetchPriority="high"
            />
            <HomeHeroScenes sizes={openingPhotoSizes}>
              <picture>
                <source {...mobileHero} />
                <img {...heroImage} alt={heroAlt} />
              </picture>
            </HomeHeroScenes>
            <div className={styles.heroCopy}>
              <div className={styles.heroIntro}>
                <p className={styles.eyebrow}>An independent guide to Türkiye</p>
                <h1 id="home-title">Your trip to Türkiye <em>starts here.</em></h1>
                <p>Find travel and health guides, or let ITO suggest a private route and places to stay.</p>
              </div>
              <div className={styles.heroActions}>
                <form className={styles.search} method="get" action="/blog" role="search" aria-label="Find a Türkiye guide">
                  <label htmlFor="home-guide-search">Search travel and health guides</label>
                  <div className={styles.searchControls}>
                    <input id="home-guide-search" name="q" type="search" placeholder="City or question" maxLength={160} />
                    <button className={styles.button} type="submit">Search</button>
                  </div>
                </form>
                <nav className={styles.heroJourneys} aria-label="Choose a planning path">
                  <Link className={styles.heroPrimary} href="/services/tourism#enquire" prefetch={false}>
                    <span><strong>Plan my private trip</strong><small>Written scope and fee</small></span>
                    <span className={styles.forwardArrow} aria-hidden="true"><HomeArrow /></span>
                  </Link>
                  <HomeSectionLink targetId="first-visit">
                    <span><strong>First visit</strong><small>Arrival and first days</small></span>
                    <span aria-hidden="true"><HomeArrow /></span>
                  </HomeSectionLink>
                  <Link href="/services/medical-tourism" prefetch={false}>
                    <span><strong>Health travel guides</strong><small>General information</small></span>
                    <span aria-hidden="true"><HomeArrow /></span>
                  </Link>
                </nav>
                <HomeSectionLink className={styles.heroLink} targetId="sample-itinerary">
                  See a sample itinerary<span aria-hidden="true"><HomeArrow /></span>
                </HomeSectionLink>
              </div>
            </div>
          </section>

          <nav className={styles.essentials} aria-labelledby="essentials-title">
            <h2 id="essentials-title">Travel essentials</h2>
            <ul>
              {essentials.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} prefetch={false}>
                    <strong>{item.label}<span className={styles.linkArrow} aria-hidden="true"><HomeArrow /></span></strong>
                    <span>{item.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <section className={`${styles.section} ${styles.destinations}`} id="experiences" aria-labelledby="places-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Destinations</p>
              <h2 id="places-title">Where should you go?</h2>
            </div>
            <Link className={styles.textLink} href="/all-turkiye-destinations" prefetch={false}>All destinations<span aria-hidden="true"><HomeArrow /></span></Link>
          </div>
          <div className={styles.places} role="region" aria-labelledby="places-title" tabIndex={0}>
            {featuredDestinations.map((place) => (
              <article className={styles.place} key={place.slug}>
                <Link href={`/destinations/${place.slug}`} className={styles.placeLink} prefetch={false}>
                  <Image src={place.image} alt="" fill sizes="(max-width: 760px) 74vw, (max-width: 1432px) 37vw, 550px" />
                  <div className={styles.placeCopy}>
                    <p className={styles.caption}>{place.region}</p>
                    <h3>{place.name}</h3>
                    <p>{place.description}</p>
                  </div>
                  <span className={styles.placeArrow} aria-hidden="true"><HomeArrow /></span>
                </Link>
                {place.credit && (
                  <small className={styles.placeCredit}><a href={place.credit.source}>{place.credit.name}</a> · <a href={place.credit.license}>CC BY-SA 4.0</a> · Resized</small>
                )}
              </article>
            ))}
          </div>
          <div className={styles.compare}>
            <div>
              <h3>Choosing between two places?</h3>
              <p>Compare what each place suits, where you might stay and what to plan around.</p>
            </div>
            <Link className={styles.button} href="/destinations/compare" prefetch={false}>Compare destinations<span aria-hidden="true"><HomeArrow /></span></Link>
          </div>
        </section>

        <div className={styles.planningShell}>
          <div className={styles.planning}>
            <section className={styles.firstVisit} id="first-visit" aria-labelledby="first-visit-title" tabIndex={-1}>
              <div className={styles.firstVisitIntro}>
                <h2 id="first-visit-title">First time in Türkiye?</h2>
                <ol role="list">
                  <li><Link href="/blog/turkey-visa-requirements-2026" prefetch={false}><strong>Before you go</strong><span>Visa and entry requirements</span></Link></li>
                  <li><Link href="/blog/istanbul-airport-transfer" prefetch={false}><strong>When you land</strong><span>Compare Istanbul’s airports and transfers</span></Link></li>
                </ol>
              </div>
              <div className={styles.routePicker}>
                <h3>How many days do you have?</h3>
                <ul role="list">
                  {starterRoutes.map((route) => (
                    <li key={route.href}>
                      <Link href={route.href} prefetch={false}>
                        <span className={styles.routeDuration}>{route.duration}<span aria-hidden="true"><HomeArrow /></span></span>
                        <strong>{route.title}</strong>
                        <span className={styles.routeDetail}>{route.detail}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className={styles.routeAlternatives}>
                  <Link className={styles.textLink} href="/blog/car-free-family-itinerary-turkey" prefetch={false}>Family trip without a car<span aria-hidden="true"><HomeArrow /></span></Link>
                  <Link className={styles.textLink} href="/blog/accessible-travel-turkey" prefetch={false}>Accessible travel<span aria-hidden="true"><HomeArrow /></span></Link>
                  <Link className={styles.textLink} href="/blog/best-time-to-visit-turkey" prefetch={false}>Best time to visit<span aria-hidden="true"><HomeArrow /></span></Link>
                </div>
              </div>
            </section>

            <section className={styles.sample} id="sample-itinerary" aria-labelledby="sample-itinerary-title" tabIndex={-1}>
              <div className={styles.sampleIntro}>
                <p className={styles.eyebrow}>Sample private itinerary</p>
                <h2 id="sample-itinerary-title">Three days in Istanbul</h2>
                <p>With a private planning brief, you can compare where to stay, how to get around and which arrangements you want help with.</p>
              </div>
              <div>
                <HomeItineraryPreview days={sampleDays} />
                <div className={styles.sampleDecision}>
                  <h3>Where to stay on this route</h3>
                  <dl>
                    <div>
                      <dt>Karaköy</dt>
                      <dd>Stay near the ferry and tram if you want to move between neighbourhoods.</dd>
                    </div>
                    <div>
                      <dt>Sultanahmet</dt>
                      <dd>Start on foot near Hagia Sophia and the other old-city sights.</dd>
                    </div>
                  </dl>
                </div>
                <div className={styles.sampleLinks}>
                  <Link className={styles.textLink} href="/blog/3-days-in-istanbul-itinerary" prefetch={false}>Read the full Istanbul route<span aria-hidden="true"><HomeArrow /></span></Link>
                  <Link className={styles.textLink} href="/services/tourism#example-plan" prefetch={false}>See what a private brief includes<span aria-hidden="true"><HomeArrow /></span></Link>
                </div>
              </div>
            </section>
            <section className={styles.teamIntro} id="meet-ito" aria-labelledby="team-intro-title">
              <div>
                <h2 id="team-intro-title">Who plans your trip?</h2>
                <p>Our Istanbul-based team discusses your dates, interests and pace with you, then builds a private itinerary around the parts of the trip you want help with.</p>
              </div>
              <div className={styles.teamLinks}>
                <Link className={styles.button} href="/about" prefetch={false}>Meet ITO<span aria-hidden="true"><HomeArrow /></span></Link>
                <Link className={styles.textLink} href="/legal-notice" prefetch={false}>Company details<span aria-hidden="true"><HomeArrow /></span></Link>
              </div>
            </section>
          </div>
        </div>

        <section className={styles.section} id="your-journey" aria-labelledby="journeys-title">
          <div className={styles.sectionHead}>
            <h2 id="journeys-title">Private trips and health travel</h2>
          </div>
          <div className={styles.paths}>
            {planningPaths.map((item) => (
              <article className={styles.path} key={item.id} id={item.id}>
                <div className={styles.pathPhoto}>
                  {item.image ? (
                    <Image src={item.image} alt="" fill sizes="(max-width: 530px) calc(100vw - 36px), (max-width: 760px) 36vw, (max-width: 1420px) 46vw, 660px" />
                  ) : <HealthGuideVisual />}
                </div>
                <div className={styles.pathCopy}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ul>
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href} prefetch={false}>{link.label}<span aria-hidden="true"><HomeArrow /></span></Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.agreement} id="how-it-works" aria-labelledby="agreement-title">
          <div className={styles.agreementInner}>
            <div className={styles.agreementIntro}>
              <p className={styles.eyebrow}>Planning with ITO</p>
              <h2 id="agreement-title">Know what you are paying for.</h2>
              <p>ITO is paid by you for the private travel planning you agree to in writing. We receive no provider commissions.</p>
              <ol className={styles.agreementSteps}>
                <li>Share your dates, interests and who is travelling.</li>
                <li>Discuss the route, where to stay and what you want help with.</li>
                <li>Agree the scope and service fee in writing before paid work starts.</li>
              </ol>
              <Link href="/how-we-work" className={styles.button} prefetch={false}>How the service fee works<span aria-hidden="true"><HomeArrow /></span></Link>
            </div>
            <div>
              <dl className={styles.agreementDetails}>
                <div>
                  <dt>ITO service fee</dt>
                  <dd>Your written scope sets out the work, responsibilities and fee before paid work starts.</dd>
                </div>
                <div>
                  <dt>Separate provider quotes</dt>
                  <dd>Hotels, guides and transport providers provide their own quotes and terms. Their charges are separate from the ITO planning fee.</dd>
                </div>
                <div>
                  <dt>Health travel information only</dt>
                  <dd>ITO provides general health travel guides only. Discuss assessment, treatment and follow-up with your chosen licensed medical team.</dd>
                </div>
              </dl>
              <Link href="/standard" className={styles.agreementLink} prefetch={false}>Read our provider review criteria<span aria-hidden="true"><HomeArrow /></span></Link>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.guideHub}`} id="travel-answers" aria-labelledby="travel-answers-title">
          <div className={styles.sectionHead}>
            <h2 id="travel-answers-title">Guides for your trip</h2>
            <Link className={styles.textLink} href="/blog" prefetch={false}>Browse all guides<span aria-hidden="true"><HomeArrow /></span></Link>
          </div>
          <HomeGuideHighlights />
          <div className={styles.taskGrid}>
            {homeTaskGroups.map((group) => (
              <details key={group.id} className={styles.taskGroup} aria-labelledby={`task-${group.id}`}>
                <summary><h3 id={`task-${group.id}`}>{group.title}</h3></summary>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false}>{link.label}<span aria-hidden="true"><HomeArrow /></span></Link>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
          <div className={styles.guideDirectory} id="journal">
            <h3 id="guide-categories-title">Browse by topic</h3>
            <nav className={styles.categoryList} aria-labelledby="guide-categories-title">
              {GUIDE_TOPICS.map((topic) => (
                <Link href={guideListingHref({ topic: topic.id })} key={topic.id} prefetch={false}>
                  <strong>{topic.label}</strong>
                  <span aria-hidden="true"><HomeArrow /></span>
                </Link>
              ))}
            </nav>
            <div className={styles.libraryLinks}>
              <Link className={styles.textLink} href="/blog?collection=references" prefetch={false}>Browse detailed reference articles<span aria-hidden="true"><HomeArrow /></span></Link>
              <Link className={styles.textLink} href="/editorial-policy" prefetch={false}>How we write and review guides<span aria-hidden="true"><HomeArrow /></span></Link>
            </div>
          </div>
        </section>

        <FilmGallery />
      </main>
      <HomeFooter />
    </div>
  );
}
