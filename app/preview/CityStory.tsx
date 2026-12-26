import Image from 'next/image';
import Link from 'next/link';
import { getDestination, type Destination } from '@/app/destinations/destinationData';
import { destinationPhoto } from '@/app/destinations/photography';
import AdvisorForm from './AdvisorForm';
import CityChapters from './CityChapters';
import CityPlans, { type Plan } from './CityPlans';
import Shell from './Shell';
import styles from './Preview.module.css';
import { previewPlans } from './destinations/previewPlans';

type Photo = { src: string; alt: string; subject: string; position?: string; credit?: { name: string; url: string } };

// Until the city entries carry their own `gallery`, the preview reads the
// photo sets the city-pages work has already verified.
const previewGalleries: Record<string, Photo[]> = {
  kayseri: [
    { src: '/images/dest/kayseri/02-castle-square-night.jpg', alt: 'Bürüngüz Mosque and the walls of Kayseri Castle at night', subject: 'City centre and castle', credit: { name: 'Yusuf Eray Sayıcı', url: 'https://www.pexels.com/photo/people-on-the-street-near-burunguz-camii-mosque-and-kayseri-castle-in-kayseri-turkey-during-nighttime-10860991/' } },
    { src: '/images/dest/kayseri/01-erciyes.jpg', alt: 'Mount Erciyes and the ski lifts above Kayseri', subject: 'Mount Erciyes', credit: { name: 'Ahmed', url: 'https://www.pexels.com/photo/welcome-billboard-of-mount-erciyes-kayseri-turkey-19271759/' } },
    { src: '/images/dest/kayseri/03-hunat-hatun.jpg', alt: 'The tomb and minaret of the Hunat Hatun Complex in Kayseri', subject: 'Hunat Hatun Complex', credit: { name: 'Mehmet Turgut Kirkgoz', url: 'https://www.pexels.com/photo/hunat-hatun-complex-buildings-in-kayseri-turkey-19185826/' } },
    { src: '/images/dest/kayseri/04-talas-houses.jpg', alt: 'Old stone houses on the hillside at Talas, Kayseri', subject: 'Talas', credit: { name: 'Ahmed', url: 'https://www.pexels.com/photo/cityscape-of-kayseri-19299645/' } },
  ],
};

function photosFor(city: Destination): Photo[] {
  const own = (city as Destination & { gallery?: Photo[] }).gallery;
  if (own?.length) return own;
  if (previewGalleries[city.slug]) return previewGalleries[city.slug];
  const photo = destinationPhoto(city.slug);
  if (photo) return [{ src: photo.src, alt: photo.alt, subject: photo.regional ? photo.alt : city.name, position: photo.position }];
  return city.cover ? [{ src: city.cover, alt: city.name, subject: city.name }] : [];
}

/** The photograph that shows a sight, or the next one in turn when none does. */
function match(photos: Photo[], name: string, turn: number): Photo {
  const wanted = name.toLowerCase();
  return photos.find((photo) => wanted.includes(photo.subject.toLowerCase()) || photo.subject.toLowerCase().includes(wanted))
    ?? photos[turn % photos.length];
}

type Props = {
  city: Destination;
  /** The published page under /destinations. Without it, the preview frame is used. */
  live?: boolean;
  guides?: { label: string; href: string }[];
  compareHref?: string;
};

/** A city told in pictures: opening, the place, the sights one screen at a time, districts, planning, plans and questions. */
export default function CityStory({ city, live = false, guides = [], compareHref }: Props) {
  const photos = photosFor(city);
  const [lead, second = lead] = photos;
  const chapters = city.attractions.map((sight, index) => {
    const photo = match(photos, sight.name, index + 1);
    return { name: sight.name, desc: sight.desc, image: photo.src, alt: photo.alt, subject: photo.subject };
  });
  const [opening, ...rest] = city.intro;
  const pairs = city.pairWith.map((other) => getDestination(other)).filter((other): other is Destination => Boolean(other));
  const plans = (city as Destination & { plans?: Plan[] }).plans ?? previewPlans[city.slug] ?? [];
  const facts = [
    { label: 'Best time', text: city.practical.bestTime },
    { label: 'How long', text: city.practical.howLong },
    { label: 'Getting there', text: city.practical.gettingThere },
  ];

  return (
    <Shell live={live}>
      <section className={styles.csOpen} aria-labelledby="city-title">
        {lead && <Image src={lead.src} alt={lead.alt} fill priority sizes="100vw" style={lead.position ? { objectPosition: lead.position } : undefined} />}
        <div className={styles.csOpenShade} />
        <div className={`${styles.wrap} ${styles.csOpenInner}`}>
          <div>
            {live && <nav className={styles.csCrumbs} aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/all-turkiye-destinations">Destinations</Link> / <span aria-current="page">{city.name}</span></nav>}
            <p className={styles.csRegion}>{city.region}</p>
            <h1 id="city-title">{city.name}</h1>
          </div>
          <div className={styles.csOpenFoot}>
            <p className={styles.csTagline}>{city.tagline}</p>
            <nav className={styles.csIndex} aria-label="On this page">
              <a href="#place"><b>01</b>The place</a>
              <a href="#sights"><b>02</b>What to see</a>
              {city.districts?.length ? <a href="#around"><b>03</b>Around the province</a> : null}
              <a href="#plan"><b>04</b>Plan it</a>
              {plans.length > 0 && <a href="#plans"><b>05</b>Ready-made plans</a>}
            </nav>
          </div>
        </div>
      </section>

      <section className={styles.csPlace} id="place" aria-labelledby="place-title">
        <div className={`${styles.wrap} ${styles.csPlaceGrid} ${photos.length > 1 ? '' : styles.csPlaceSolo}`}>
          {photos.length > 1 && (
            <figure className={styles.csPlacePhoto}>
              <Image src={second.src} alt={second.alt} fill sizes="(max-width: 980px) 100vw, 46vw" />
            </figure>
          )}
          <div className={styles.csPlaceText}>
            <p className={styles.label} id="place-title">01 · The place</p>
            <p className={styles.csLead}>{opening}</p>
            {rest.map((paragraph) => <p key={paragraph.slice(0, 32)}>{paragraph}</p>)}
          </div>
        </div>
      </section>

      <section className={styles.csSights} id="sights" aria-labelledby="sights-title">
        <header className={`${styles.wrap} ${styles.csSightsHead}`}>
          <p className={styles.label}>02 · What to see</p>
          <h2 id="sights-title">{city.attractions.length} reasons to stop in <em>{city.name}.</em></h2>
        </header>
        <CityChapters chapters={chapters} />
      </section>

      {city.districts?.length ? (
        <section className={styles.csAround} id="around" aria-labelledby="around-title">
          <header className={styles.wrap}>
            <p className={styles.label}>03 · Around the province</p>
            <h2 id="around-title">Districts and <em>nearby routes.</em></h2>
          </header>
          <ul className={styles.csRail}>
            {city.districts.map((district, index) => {
              const photo = match(photos, district.name, index);
              return (
                <li key={district.name}>
                  <Image src={photo.src} alt="" fill sizes="(max-width: 640px) 80vw, 380px" />
                  <div>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <h3>{district.name}</h3>
                    <p>{district.desc}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className={styles.csPlan} id="plan" aria-labelledby="plan-title">
        <div className={`${styles.wrap} ${styles.csPlanGrid}`}>
          <div>
            <p className={styles.label}>04 · Plan it</p>
            <h2 id="plan-title">When, how long and <em>how to arrive.</em></h2>
            <dl className={styles.csFacts}>
              {facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.text}</dd></div>)}
            </dl>
            {guides.length > 0 && (
              <nav className={styles.csGuides} aria-labelledby="guides-title">
                <h3 id="guides-title">Detailed planning guides</h3>
                <ul>{guides.map((guide) => <li key={guide.href}><Link href={guide.href} prefetch={false}>{guide.label}<span aria-hidden="true">→</span></Link></li>)}</ul>
              </nav>
            )}
            {pairs.length > 0 && (
              <div className={styles.csPairs}>
                <p>Combine it with</p>
                {pairs.map((other) => <Link key={other.slug} href={`/destinations/${other.slug}`}>{other.name}<span aria-hidden="true">↗</span></Link>)}
                {compareHref && <Link href={compareHref} prefetch={false}>Compare two destinations<span aria-hidden="true">↗</span></Link>}
              </div>
            )}
          </div>
          <div className={styles.sideForm} id="advisor">
            <AdvisorForm compact title={`Planning ${city.name}?`} context={`City page: ${city.name}`} page={`${live ? '' : '/preview'}/destinations/${city.slug}`} submitLabel="Ask an advisor" />
          </div>
        </div>
      </section>

      {plans.length > 0 && (
        <section className={styles.csPlans} id="plans" aria-labelledby="plans-title">
          <div className={styles.wrap}>
            <p className={styles.label}>05 · Ready-made plans</p>
            <h2 id="plans-title">{plans.map((plan) => plan.days).join(', ').replace(/, (\d+)$/, ' or $1')} days in <em>{city.name}.</em></h2>
            <CityPlans city={city.name} plans={plans} />
          </div>
        </section>
      )}

      <section className={styles.csFaq} aria-labelledby="faq-title">
        <div className={`${styles.wrap} ${styles.csFaqGrid}`}>
          <h2 id="faq-title">Questions <em>people ask.</em></h2>
          <div>
            {city.faq.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
        <div className={`${styles.wrap} ${styles.csFoot}`}>
          <p><strong>ITO Editorial Team</strong>{city.reviewed ? ` · Checked ${city.reviewed}` : ''}. Opening hours and closures change, so confirm them before you travel.</p>
          {city.sources?.length ? (
            <details>
              <summary>Sources ({city.sources.length})</summary>
              <ul>{city.sources.map((source) => <li key={source.url}><a href={source.url} rel="noopener noreferrer" target="_blank">{source.label}</a></li>)}</ul>
            </details>
          ) : null}
          {photos.some((photo) => photo.credit) && <p className={styles.csCredits}>
            Photographs: {photos.filter((photo) => photo.credit).map((photo, index) => (
              <span key={photo.src}>{index > 0 && ', '}<a href={photo.credit!.url} rel="noopener noreferrer" target="_blank">{photo.subject} by {photo.credit!.name}</a></span>
            ))} (Pexels).
          </p>}
        </div>
      </section>
    </Shell>
  );
}
