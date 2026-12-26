import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL } from '@/lib/config';
import SiteHeader from '@/app/components/SiteHeader';
import SiteFooter from '@/app/components/SiteFooter';
import EditorialPhoto from '@/app/components/EditorialPhoto';
import Link from 'next/link';
import { getDestination, destinationSlugs } from '../destinationData';
import { getLibraryArticle, getLibraryArticles } from '@/lib/library-content.mjs';
import LibraryArticle, { libraryMetadata } from '@/app/blog/LibraryArticle';
import styles from '@/app/destinations/[slug]/Destination.module.css';
import { destinationPhoto } from '../photography';
import { guidesForPlace } from '@/app/blog/relatedGuides';

const planningGuides: Partial<Record<string, { label: string; href: string }[]>> = {
  istanbul: [
    { label: 'Build a three-day Istanbul route', href: '/blog/3-days-in-istanbul-itinerary' },
    { label: 'Compare the airports and transfers', href: '/blog/istanbul-airport-transfer' },
    { label: 'Choose where to stay', href: '/blog/where-to-stay-in-istanbul' },
    { label: 'Plan a hotel departure before sunrise', href: '/services/how-should-you-plan-an-early-morning-departure-from-an-istanbul-hotel' },
    { label: 'Find a backup for the last ferry', href: '/blog/how-do-you-avoid-missing-the-last-ferry-across-the-bosphorus' },
  ],
  cappadocia: [
    { label: 'Choose a base town', href: '/blog/cappadocia-where-to-stay-base-town' },
    { label: 'Plan three days in Cappadocia', href: '/blog/3-days-in-cappadocia' },
    { label: 'Compare airport transfers', href: '/blog/cappadocia-airport-transfer' },
  ],
  antalya: [
    { label: 'Plan your arrival at Antalya Airport', href: '/services/antalya-airport-ayt-guide' },
    { label: 'Explore a Turkish Riviera route', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide' },
    { label: 'Plan an archaeology museum visit', href: '/services/antalya-archaeology-museum' },
  ],
  ankara: [
    { label: 'Plan an Anıtkabir visit with limited mobility', href: '/destinations/how-can-you-visit-anitkabir-with-limited-mobility' },
  ],
  konya: [
    { label: 'Visit Çatalhöyük without hiring a car', href: '/destinations/can-you-visit-catalhoyuk-without-renting-a-car' },
    { label: 'Plan a day in Sille', href: '/destinations/how-do-you-plan-a-visit-to-sille-from-central-konya' },
  ],
  gaziantep: [
    { label: 'Plan meals around dietary requirements', href: '/blog/how-should-you-plan-a-gaziantep-food-trip-with-dietary-restrictions' },
  ],
};

export function generateStaticParams() {
  return [...destinationSlugs, ...getLibraryArticles('destinations').map((a) => a.slug)].map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  const library = d ? undefined : getLibraryArticle('destinations', slug);
  if (library) return libraryMetadata(library);
  if (!d) return {};
  const photo = destinationPhoto(slug);
  return {
    title: `${d.name}, Türkiye — What to See & How We Plan It`,
    description: `${d.tagline} A private, honest guide to ${d.name} and the places worth your time — planned around you by Itinerary of Türkiye.`,
    alternates: { canonical: `${SITE_URL}/destinations/${d.slug}` },
    openGraph: { title: `${d.name}, Türkiye`, description: d.tagline, url: `${SITE_URL}/destinations/${d.slug}`, type: 'article', ...(photo && !photo.regional ? { images: [photo.src] } : {}) },
  };
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDestination(slug);
  const library = d ? undefined : getLibraryArticle('destinations', slug);
  if (library) return <LibraryArticle article={library} />;
  if (!d) notFound();

  const url = `${SITE_URL}/destinations/${d.slug}`;
  const pairs = d.pairWith.map(getDestination).filter((x) => x !== undefined);
  const photo = destinationPhoto(slug);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: `${d.name}, Türkiye`,
      description: d.tagline,
      url,
      ...(photo && !photo.regional ? { image: `${SITE_URL}${photo.src}` } : {}),
      containedInPlace: { '@type': 'Country', name: 'Türkiye' },
      includesAttraction: d.attractions.map((a) => ({ '@type': 'TouristAttraction', name: a.name, description: a.desc })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'All Türkiye Destinations', item: `${SITE_URL}/all-turkiye-destinations` },
        { '@type': 'ListItem', position: 3, name: d.name, item: url },
      ],
    },
  ];


  const districts = d.districts ?? [];
  const sources = d.sources ?? [];
  const reviewedLabel = d.reviewed
    ? new Date(`${d.reviewed}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    : undefined;
  const comparable = ['istanbul', 'cappadocia', 'antalya', 'bodrum'].includes(d.slug);
  const comparisonTarget = d.slug === 'cappadocia' ? 'istanbul' : 'cappadocia';
  const curatedGuides = planningGuides[d.slug] ?? [];
  // Curated links first, then every guide that names this place, so city pages lead to their detail guides.
  const guides = [...curatedGuides, ...guidesForPlace(d.slug, d.name, curatedGuides.map((guide) => guide.href), 12 - curatedGuides.length)];

  return <div className={styles.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <a className={styles.skip} href="#destination-content">Skip to content</a>
    <SiteHeader />
    <main id="destination-content" className={styles.content} tabIndex={-1}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li><Link href="/all-turkiye-destinations">Destinations</Link></li><li aria-current="page">{d.name}</li></ol></nav>
      <section className={styles.hero} aria-labelledby="destination-title">
        <div className={styles.heroCopy}><p className={styles.eyebrow}>{d.region}</p><h1 id="destination-title">{d.name}</h1><p className={styles.tagline}>{d.tagline}</p>
          <div className={styles.highlights}><p>Ideas to explore</p><ul>{d.attractions.slice(0, 3).map(attraction => <li key={attraction.name}>{attraction.name}</li>)}</ul></div>
        </div>
        {photo && <EditorialPhoto
          className={styles.photo}
          src={photo.src}
          alt={photo.alt}
          position={photo.position}
          caption={photo.regional ? `Regional photograph · ${photo.alt}` : photo.alt}
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1200px) 44vw, 520px"
          priority
        />}
      </section>

      <nav className={styles.jumpNav} aria-label="On this page"><a href="#visit-planning">Plan your visit</a><a href="#overview">The place</a><a href="#what-to-see">What to see</a>{districts.length > 0 && <a href="#districts">Districts</a>}<a href="#common-questions">Questions</a>{pairs.length > 0 && <a href="#nearby-places">Connect your route</a>}</nav>

      <section id="visit-planning" className={styles.practical} aria-labelledby="planning-title"><h2 id="planning-title">Plan the practical side.</h2><dl>
        <div><dt>When to go</dt><dd>{d.practical.bestTime}</dd></div>
        <div><dt>Time to allow</dt><dd>{d.practical.howLong}</dd></div>
        <div><dt>Getting there</dt><dd>{d.practical.gettingThere}</dd></div>
      </dl>
        {guides.length > 0 && (
          <nav className={styles.planningGuides} aria-labelledby="planning-guides-title">
            <h3 id="planning-guides-title">Detailed planning guides</h3>
            <ul>{guides.map((guide) => <li key={guide.href}><Link href={guide.href} prefetch={false}>{guide.label}</Link></li>)}</ul>
          </nav>
        )}
        {comparable && <Link className={styles.textLink} href={`/destinations/compare?from=${d.slug}&to=${comparisonTarget}`}>Compare {d.name} with another destination</Link>}
      </section>

      <section id="overview" className={styles.overview} aria-labelledby="overview-title"><div><p className={styles.eyebrow}>Get a feel for the place</p><h2 id="overview-title">A little closer<br />to {d.name}.</h2></div><div>{d.intro.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div></section>

      <section id="what-to-see" className={styles.section} aria-labelledby="attractions-title"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Build your own shortlist</p><h2 id="attractions-title">What to see in {d.name}</h2></div><p>Use these starting points to decide what belongs in your visit.</p></div>
        <ul className={styles.attractions}>{d.attractions.map(attraction => <li key={attraction.name}><h3>{attraction.name}</h3><p>{attraction.desc}</p></li>)}</ul>
      </section>

      {districts.length > 0 && <section id="districts" className={styles.section} aria-labelledby="districts-title"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Beyond the centre</p><h2 id="districts-title">Districts and routes around {d.name}</h2></div><p>Where the main sights are, district by district, so you can group them into days.</p></div>
        <ul className={styles.attractions}>{districts.map(district => <li key={district.name}><h3>{district.name}</h3><p>{district.desc}</p></li>)}</ul>
      </section>}

      {pairs.length > 0 && <section id="nearby-places" className={styles.connections} aria-labelledby="connections-title"><div><p className={styles.eyebrow}>Connect the places</p><h2 id="connections-title">Where next?</h2><p>Explore these guides as you consider a wider route.</p></div><nav aria-label={`Places to pair with ${d.name}`}>{pairs.map(place => <Link key={place.slug} href={`/destinations/${place.slug}`}>{place.name}</Link>)}</nav></section>}

      <section id="common-questions" className={`${styles.section} ${styles.faq}`} aria-labelledby="faq-title"><div><p className={styles.eyebrow}>Before you go</p><h2 id="faq-title">Your questions<br />about {d.name}.</h2></div><div>{d.faq.map(faq => <details key={faq.q}><summary>{faq.q}<span aria-hidden="true">+</span></summary><p>{faq.a}</p></details>)}</div></section>

      {sources.length > 0 && <section className={styles.sources} aria-labelledby="sources-title">
        <h2 id="sources-title">Sources and review</h2>
        <p>Written by the ITO Editorial Team{reviewedLabel && <> and checked against the sources below on <time dateTime={d.reviewed}>{reviewedLabel}</time></>}. Opening hours and closures change, so confirm them before you travel.</p>
        <ul>{sources.map(source => <li key={source.url}><a href={source.url} rel="noopener noreferrer" target="_blank">{source.label}</a></li>)}</ul>
      </section>}

      <section className={styles.nextSteps} aria-labelledby="next-title"><div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Choose your next step</p><h2 id="next-title">Make the guide useful.</h2></div></div><div className={styles.nextGrid}>
        <Link href="/all-turkiye-destinations"><span>Keep exploring</span><h3>Find another place.</h3><p>Browse the destination guides and see what else fits your visit.</p><strong>Explore all destinations</strong></Link>
        <Link href={`/blog?q=${encodeURIComponent(d.name)}`}><span>Plan independently</span><h3>Look into the details.</h3><p>Find related guides about {d.name}, practical choices and experiences.</p><strong>Find related guides</strong></Link>
        <Link href="/services/tourism"><span>Personal planning</span><h3>Bring your route together.</h3><p>See how client-paid planning works, what ITO can coordinate and how fees are agreed.</p><strong>Explore private journey support</strong></Link>
      </div></section>
    </main>
    <SiteFooter />
  </div>;
}
