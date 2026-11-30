import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/app/components/SiteHeader';
import FilmGallery from '@/app/components/home/FilmGallery';
import HomeFooter from '@/app/components/home/HomeFooter';
import HomeArrow from '@/app/components/home/HomeArrow';
import { getBlogEntries } from '@/app/blog/blogCatalog';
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

const planningPaths = [
  {
    id: 'first-visit',
    title: 'First time in Türkiye',
    image: '/images/home/galata-tower.jpg',
    description: 'Start with one city. With three days in Istanbul, you can explore the old city, cross the Bosphorus and see more than one neighbourhood.',
    links: [
      { label: 'A three-day Istanbul route', href: '/blog/3-days-in-istanbul-itinerary' },
      { label: 'From Istanbul Airport to your hotel', href: '/blog/istanbul-airport-transfer' },
      { label: 'Compare where to go next', href: '/destinations/compare' },
    ],
  },
  {
    id: 'tourism',
    title: 'A private journey',
    image: '/images/dest/datca.jpg',
    description: 'Tell us your dates, interests and pace. A written brief can bring together a route, stay options and the arrangements you want help with.',
    links: [
      { label: 'See a sample private plan', href: '/services/tourism#example-plan' },
      { label: 'Understand the service fee', href: '/how-we-work#service-fee' },
      { label: 'Explore private planning', href: '/services/tourism' },
    ],
  },
  {
    id: 'health',
    title: 'Health travel guides',
    image: '/images/home/aesthetic-clinic.jpg',
    description: 'Before you commit, check provider credentials, ask for an itemised quote and confirm who will handle follow-up back home.',
    links: [
      { label: 'Check a clinic or provider', href: '/blog/verify-clinic-in-turkey' },
      { label: 'Read a written treatment quote', href: '/services/reading-medical-quote-turkey' },
      { label: 'Plan follow-up before you travel', href: '/blog/medical-aftercare-abroad-turkey' },
      { label: 'Browse health travel guides', href: '/services/medical-tourism' },
    ],
  },
];

const featuredDestinations = [
  { slug: 'istanbul', name: 'Istanbul', region: 'Marmara', description: 'A city break for museums, markets and days that move between neighbourhoods by ferry.' },
  { slug: 'cappadocia', name: 'Cappadocia', region: 'Central Anatolia', description: 'Valley walks, rock-cut churches and early mornings outdoors.' },
  { slug: 'antalya', name: 'Antalya', region: 'Mediterranean', description: 'Coastal days, an old harbour and ancient sites within reach.' },
];

const featuredQuestion = {
  slug: 'accessible-travel-turkey',
  title: 'How accessible is travel in Türkiye?',
  note: 'Plan around walking distances, step-free access and the questions to ask before booking.',
  image: '/images/dest/izmir.jpg',
};

const moreQuestions = [
  { slug: 'istanbul-museum-pass-or-single-tickets', title: 'Istanbul Museum Pass or individual tickets?', topic: 'Culture & sights' },
  { slug: 'cappadocia-where-to-stay-base-town', title: 'Which Cappadocia town should I stay in?', topic: 'Where to stay' },
  { slug: 'istanbul-layover-itinerary', title: 'Can I see Istanbul on a layover?', topic: 'Airports & arrivals' },
  { slug: 'dental-implant-brands-turkey', title: 'How can I verify the brand of a dental implant?', topic: 'Health travel' },
];

export default function Home() {
  const availableGuides = new Set(getBlogEntries().map((entry) => entry.slug));

  return (
    <div className={styles.home} id="top">
      <a className={styles.skip} href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <div className={styles.opening}>
          <section className={styles.hero} aria-labelledby="home-title">
            <figure className={styles.heroPhoto}>
              <Image
                src="/images/dest/istanbul.jpg"
                alt="The Istanbul skyline and mosque minarets against an orange sunset"
                fill
                sizes="(max-width: 760px) 100vw, (max-width: 1420px) 66vw, 900px"
                fetchPriority="high"
                loading="eager"
              />
              <figcaption>Istanbul at dusk</figcaption>
            </figure>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>An independent guide to Türkiye</p>
              <h1 id="home-title">Your trip to Türkiye <em>starts here.</em></h1>
              <p>Find guides for your first visit or health travel, or plan a private itinerary with ITO.</p>
              <form className={styles.search} method="get" action="/blog" role="search" aria-label="Find a Türkiye guide">
                <label htmlFor="home-guide-search">Search the guides</label>
                <div className={styles.searchControls}>
                  <input id="home-guide-search" name="q" type="search" placeholder="City, topic or question" maxLength={160} />
                  <button className={styles.button} type="submit">Search</button>
                </div>
              </form>
              <nav className={styles.heroJourneys} aria-label="Choose a planning path">
                <a href="#first-visit">First visit</a>
                <Link prefetch={false} href="/services/tourism">Private journeys</Link>
                <Link prefetch={false} href="/services/medical-tourism">Health travel guides</Link>
              </nav>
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

        <section className={styles.section} id="your-journey" aria-labelledby="journeys-title">
          <div className={styles.sectionHead}>
            <h2 id="journeys-title">What brings you to Türkiye?</h2>
          </div>
          <div className={styles.paths}>
            {planningPaths.map((item) => (
              <article className={styles.path} key={item.id} id={item.id} tabIndex={item.id === 'first-visit' ? -1 : undefined}>
                <div className={styles.pathPhoto}>
                  <Image src={item.image} alt="" fill sizes="(max-width: 700px) 92vw, (max-width: 1000px) 34vw, 440px" />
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
          <div className={styles.agreementIntro}>
            <p className={styles.eyebrow}>Planning with ITO</p>
            <h2 id="agreement-title">Know what you are paying for.</h2>
            <p>ITO is paid by you for the private travel planning you agree to in writing. We receive no provider commissions.</p>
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
        </section>

        <section className={styles.section} id="travel-answers" aria-labelledby="travel-answers-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Practical questions</p>
              <h2 id="travel-answers-title">Find your next step.</h2>
            </div>
            <Link className={styles.textLink} href="/blog" prefetch={false}>Search all guides<span aria-hidden="true"><HomeArrow /></span></Link>
          </div>
          <div className={styles.taskGrid}>
            {homeTaskGroups.map((group) => (
              <section key={group.id} className={styles.taskGroup} aria-labelledby={`task-${group.id}`}>
                <h3 id={`task-${group.id}`}>{group.title}</h3>
                <p>{group.description}</p>
                <ul>
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} prefetch={false}>{link.label}<span aria-hidden="true"><HomeArrow /></span></Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className={styles.section} id="experiences" aria-labelledby="places-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Destinations</p>
              <h2 id="places-title">Where should you go?</h2>
            </div>
            <Link className={styles.textLink} href="/all-turkiye-destinations" prefetch={false}>All destinations<span aria-hidden="true"><HomeArrow /></span></Link>
          </div>
          <div className={styles.places}>
            {featuredDestinations.map((place) => (
              <article className={styles.place} key={place.slug}>
                <Link href={`/destinations/${place.slug}`} className={styles.placeLink} prefetch={false}>
                  <Image src={`/images/dest/${place.slug}.jpg`} alt="" fill sizes="(max-width: 540px) 85vw, (max-width: 760px) 50vw, 41vw" />
                  <div className={styles.placeCopy}>
                    <p className={styles.caption}>{place.region}</p>
                    <h3>{place.name}</h3>
                    <p>{place.description}</p>
                  </div>
                  <span className={styles.placeArrow} aria-hidden="true"><HomeArrow /></span>
                </Link>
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

        <section className={styles.library} id="journal" aria-labelledby="home-guides-title">
          <div className={styles.section}>
            <div className={styles.sectionHead}>
              <h2 id="home-guides-title">The Türkiye guide library.</h2>
              <Link className={styles.textLink} href="/blog" prefetch={false}>Browse all guides<span aria-hidden="true"><HomeArrow /></span></Link>
            </div>
            <nav className={styles.categoryList} aria-label="Guide categories">
              {GUIDE_TOPICS.map((topic) => (
                <Link href={guideListingHref({ topic: topic.id })} key={topic.id} prefetch={false}>
                  <strong>{topic.label}</strong>
                  <span aria-hidden="true"><HomeArrow /></span>
                </Link>
              ))}
            </nav>

            <div className={styles.guideShelf}>
              {availableGuides.has(featuredQuestion.slug) && (
                <Link href={`/blog/${featuredQuestion.slug}`} className={styles.leadGuide} prefetch={false}>
                  <Image src={featuredQuestion.image} alt="" fill sizes="(max-width: 760px) 90vw, 48vw" />
                  <div>
                    <h3>{featuredQuestion.title}</h3>
                    <p>{featuredQuestion.note}</p>
                  </div>
                  <span className={styles.placeArrow} aria-hidden="true"><HomeArrow /></span>
                </Link>
              )}
              <div className={styles.questions}>
                <h3>Start with a question</h3>
                <ul>
                  {moreQuestions.filter((item) => availableGuides.has(item.slug)).map((item) => (
                    <li key={item.slug}>
                      <Link href={`/blog/${item.slug}`} prefetch={false}>
                        <span><small>{item.topic}</small>{item.title}</span>
                        <span aria-hidden="true"><HomeArrow /></span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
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
