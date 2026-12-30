import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { destFocus } from '@/lib/imageFocus';
import { ServiceBreadcrumb, ServiceEnquiry, ServiceGuides, ServiceShell } from '@/app/(en)/services/_components/ServiceShell';
import s from '@/app/(en)/services/_components/ServicePages.module.css';

export const metadata: Metadata = {
  title: 'Private Türkiye Travel — Culture, History, Gastronomy & Coast',
  description: 'Client-paid private travel planning for Türkiye. Explore a tailored route, stay and experience options, with a fixed ITO fee for each service level and separate provider costs.',
  alternates: { canonical: `${SITE_URL}/services/tourism` },
};

const experiences = [
  { title: 'History, with context.', image: 'ephesus', alt: 'Ancient stone buildings and columns at Ephesus', copy: 'A route through the places that interest you, with room to consider the right guide, the pace of each day and what to leave for another visit.', href: '/destinations/ephesus', label: 'Explore Ephesus' },
  { title: 'A place at the table.', image: 'gaziantep', alt: 'A view of Gaziantep in southeastern Türkiye', copy: 'Regional food, local neighbourhoods and time for a meal to become part of the journey. Share your preferences and dietary requirements in the planning brief.', href: '/destinations/gaziantep', label: 'Explore Gaziantep' },
  { title: 'A little breathing space.', image: 'kas', alt: 'Kaş and the turquoise water of the Lycian coast', copy: 'Coastal towns and slower days, balanced with the practicalities of getting there. Your interests help decide how much to fit into the time you have.', href: '/destinations/kas', label: 'Explore Kaş' },
];

export default function TourismServicePage() {
  return <ServiceShell>
    <section className={`${s.wrap} ${s.hero}`} aria-labelledby="private-title">
      <ServiceBreadcrumb current="Private journeys" />
      <div className={s.privateHero}>
        <div className={s.heroCopy}>
          <p className={s.eyebrow}>Private journey planning</p>
          <h1 id="private-title">Your time in Türkiye.<br />{' '}<span>Thoughtfully put together.</span></h1>
          <p className={s.lede}>For visitors who want a journey shaped around their interests and pace. ITO brings a proposed route, stay options and practical arrangements into one personal planning brief.</p>
          <div className={s.heroActions}><a className={s.primary} href="#enquire">Discuss your private journey</a><a className={s.textLink} href="#example-plan">See an example brief</a></div>
          <p className={s.feeLine}>You pay ITO a fixed fee for the service level you choose. Scope and fee are agreed in writing before paid work begins; accommodation, guides and transport are separate provider costs.</p>
        </div>
        <EditorialPhoto className={s.heroPhoto} src="/images/pexels-3889742-1920x1080.jpg" alt="Travellers watching hot-air balloons rise at dawn in Cappadocia" caption="Dawn in Cappadocia" sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 760px) calc(100vw - 64px), (max-width: 1380px) 43vw, 552px" priority />
      </div>
    </section>

    <section className={`${s.wrap} ${s.atAGlance}`} aria-label="Private journey planning at a glance">
      <div><h2>Who this is for</h2><p>International visitors who want help turning their interests, available time and practical needs into a workable route.</p></div>
      <div><h2>What ITO brings together</h2><p>A planning brief, options to compare and coordination of the arrangements included in your agreed scope.</p></div>
      <div><h2>How the relationship works</h2><p>Client-paid advice, no provider commissions, and a clear distinction between the ITO fee and third-party costs.</p></div>
    </section>

    <section className={s.section} aria-labelledby="experience-title">
      <div className={s.sectionHeading}><div><p className={s.eyebrow}>Begin with what you enjoy</p><h2 id="experience-title">One country.<br />{' '}<span>Your own way through it.</span></h2></div><p>These are starting points for a conversation. Your itinerary can blend different interests and leave space for a slower day.</p></div>
      <div className={s.experienceGrid}>{experiences.map(item => <article className={s.experienceCard} key={item.image}>
        <EditorialPhoto className={s.experiencePhoto} src={`/images/dest/${item.image}.jpg`} alt={item.alt} position={destFocus(item.image)} sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 760px) calc(100vw - 64px), (max-width: 1380px) 29vw, 410px" />
        <h3>{item.title}</h3><p>{item.copy}</p><Link className={s.textLink} href={item.href}>{item.label}</Link>
      </article>)}</div>
    </section>

    <section id="example-plan" className={`${s.section} ${s.example}`} aria-labelledby="example-title">
      <div className={s.exampleIntro}><p className={s.eyebrow}>A useful plan is something you can act on</p><h2 id="example-title">See what comes<br /><span>together.</span></h2><p>A brief makes the route, open questions and next decisions easier to see in one place.</p><p className={s.exampleNote}>Illustrative format only. This is an example of a planning deliverable, rather than a booked itinerary or a fixed package. Your brief depends on the agreed scope and provider availability.</p></div>
      <div className={s.brief}><div className={s.briefTop}><h3>Your journey brief</h3><span className={s.exampleTag}>Illustrative example</span></div><dl>
        <div><dt>Your priorities</dt><dd>Culture, regional food and an unhurried pace, with time to explore independently.</dd></div>
        <div><dt>A suggested route</dt><dd>Istanbul and Cappadocia, with the sequence considered around your dates and connections.</dd></div>
        <div><dt>Options to compare</dt><dd>Stay locations, guiding requirements and transfer options, with provider costs shown separately.</dd></div>
        <div><dt>A clear next step</dt><dd>What you want to select, what still needs confirmation, the responsibilities, and the fixed ITO fee for your service level.</dd></div>
      </dl></div>
    </section>

    <section className={`${s.section} ${s.process}`} aria-labelledby="private-process-title">
      <div className={s.sectionHeading}><div><p className={s.eyebrow}>From an idea to agreed arrangements</p><h2 id="private-process-title">Plan with the<br /><span>whole picture in view.</span></h2></div></div>
      <ol className={s.stepGrid}>
        <li><h3>Start with your brief</h3><p>Tell us your possible dates, who is travelling, what you enjoy and any access or practical requirements you want considered.</p></li>
        <li><h3>Consider the options</h3><p>Discuss a proposed route and the trade-offs between pace, location and arrangements. We set out the work you would like ITO to take on.</p></li>
        <li><h3>Agree the coordination</h3><p>Confirm the scope, responsibilities and fixed fee in writing before paid work starts. Provider arrangements remain subject to their own availability and terms.</p></li>
      </ol>
      <div className={s.feeBand}><div><h3>The ITO service fee</h3><p>Each service level has its own fixed fee, so the fee follows the level you choose and is never a percentage of your trip. <Link className={s.textLink} href="/how-we-work#service-fee">See the fee for each level</Link>. The written scope explains what is included, what remains your responsibility and how any additional work would be agreed.</p></div><div><h3>Separate provider costs</h3><p>Accommodation, guides, activities and transport have their own quotes and terms. A suggested option is available to discuss before you decide to proceed.</p><Link className={s.textLink} href="/how-we-work">How our service works</Link></div></div>
      <div className={s.scopeGrid}>
        <div className={s.scopePanel}>
          <h3>Transport-only and guided days</h3>
          <p>Ask the transport provider to quote the route, waiting time, extra stops and any tolls. If you want a guided museum or archaeological visit, ask for a separate quote that lists the sites, hours and language. Check which admissions you need to arrange.</p>
        </div>
        <div className={s.scopePanel}>
          <h3>Keeping options open on a private itinerary</h3>
          <p>Ask which stops can move and when a change costs more. Plan a nearby alternative for a weather-dependent outing. If you have a guide or driver for a set period, check how moving a stop would affect their time and your total cost.</p>
        </div>
      </div>
    </section>

    <ServiceGuides title="Useful before you decide." guides={[
      { href: '/blog/cappadocia-where-to-stay-base-town', title: 'Choose your Cappadocia base', copy: 'Compare the setting and practical differences between the main base towns.', image: '/images/dest/cappadocia.jpg', tag: 'Stays & experiences' },
      { href: '/blog/istanbul-museum-access-planning-checklist', title: 'Plan around your access needs', copy: 'Prepare questions about entrances, seating and the route before a museum day.', image: '/images/dest/istanbul.jpg', tag: 'Destinations & itineraries' },
      { href: '/blog/istanbul-ferry-cancellations-bad-weather', title: 'Leave room for a plan B', copy: 'Know where to check ferry information and consider an alternative route.', image: '/images/hero-poster-1920x1080.jpg', tag: 'Before you travel' },
      { href: '/services/how-do-you-compare-airport-transfer-prices-for-a-large-group', title: 'Compare group transfer quotes', copy: 'Check seats, luggage space, waiting time and the total across all vehicles.', tag: 'Airport transfers' },
    ]} />
    <ServiceEnquiry />
  </ServiceShell>;
}
