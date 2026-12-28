import Link from 'next/link';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { ServiceBreadcrumb, ServiceGuides, ServiceShell } from '@/app/(en)/services/_components/ServiceShell';
import s from '@/app/(en)/services/_components/ServicePages.module.css';

const officialDirectories = [
  {
    href: 'https://shgmturizmdb.saglik.gov.tr/EN-69061/authorized-healthcare-providers-and-facilitators.html',
    title: 'Türkiye Ministry of Health directories',
    description: 'Find the current official lists for facilities and facilitators.',
  },
  {
    href: 'https://www.healthturkiye.gov.tr/agency',
    title: 'HealthTürkiye facilitator directory',
    description: 'Check the registered name and authorization details of a facilitator.',
  },
];

export default function MedicalTravelGuidesPage() {
  return (
    <ServiceShell>
      <section className={s.healthHero} aria-labelledby="health-title">
        <div className={s.wrap}>
          <ServiceBreadcrumb current="Health travel guides" />
          <div className={s.privateHero}>
            <div className={s.heroCopy}>
              <p className={s.eyebrow}>Travel information for international visitors</p>
              <h1 id="health-title">Planning a health journey to Türkiye</h1>
              <p className={s.lede}>Use our guides to check official directories, compare written quotes and prepare questions about follow-up after you return home.</p>
              <div className={s.heroActions}>
                <Link className={s.primary} href="/blog?topic=health">Browse health travel guides</Link>
                <Link className={s.textLink} href="/clinic-quote-check">Have an offer? We read it for free</Link>
                <a className={s.textLink} href="#enquire">Open official directories</a>
              </div>
            </div>
            <EditorialPhoto className={s.heroPhoto} src="/images/home/aesthetic-clinic.jpg" alt="An empty blue examination bed in a clinic room" caption="Illustrative healthcare setting" sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 760px) calc(100vw - 64px), (max-width: 1380px) 42vw, 528px" priority />
          </div>
          <p className={s.healthScope}>ITO offers health travel information, and can read the text of an offer you already have. We do not arrange treatment. Discuss treatment, suitability and recovery directly with your licensed medical team.</p>
        </div>
      </section>

      <ServiceGuides health title="Prepare for a health journey" guides={[
        { href: '/blog/verify-clinic-in-turkey', title: 'Check a clinic or provider', copy: 'Match the facility’s legal name and address with the official directory, then check who will provide your care.', tag: 'Provider checks' },
        { href: '/services/how-do-you-organize-separate-hotel-and-clinic-bookings', title: 'Organise hotel and clinic bookings', copy: 'Keep the reservations, addresses and cancellation terms clear when they are booked separately.', tag: 'Travel logistics' },
        { href: '/services/reading-medical-quote-turkey', title: 'Compare written quotes', copy: 'Set out what is included, what is charged separately and what could change after assessment.', tag: 'Costs and terms' },
        { href: '/blog/medical-aftercare-abroad-turkey', title: 'Prepare for follow-up at home', copy: 'Agree how to contact your treating team, which records to bring home and whom to ask about local follow-up.', tag: 'Aftercare planning' },
      ]} />

      <section id="health-scope" className={s.section} aria-labelledby="health-scope-title">
        <div className={s.sectionHeading}>
          <h2 id="health-scope-title">Who to ask before you travel</h2>
          <p>Confirm important details with the team or organization responsible for them.</p>
        </div>
        <div className={s.scopeGrid}>
          <div className={s.scopePanel}>
            <h3 id="health-example-title">Your treating clinician</h3>
            <ul>
              <li><strong>Care and suitability.</strong> Ask who will perform your treatment and discuss risks and alternatives directly with that clinician.</li>
              <li><strong>Travel and recovery.</strong> Confirm whether the dates you are considering fit the follow-up plan your clinician recommends.</li>
              <li><strong>Records and follow-up.</strong> Ask which records you will receive and who you can contact once you return home.</li>
            </ul>
          </div>
          <div className={s.scopePanel}>
            <h3 id="health-process-title">The facility and your insurer</h3>
            <ul>
              <li><strong>Written costs.</strong> Ask the facility which charges are included and how extra costs would be agreed.</li>
              <li><strong>Changes and cancellation.</strong> Request written terms for deposits, changes and rescheduling.</li>
              <li><strong>Coverage.</strong> Tell the insurer about the planned care and ask for confirmation of what your policy covers.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="enquire" className={`${s.section} ${s.process}`} aria-labelledby="enquiry-title">
        <div className={s.sectionHeading}>
          <h2 id="enquiry-title">Official directories</h2>
          <p>Use current records and ask the relevant organization about any details you cannot verify.</p>
        </div>
        <div className={s.scopeGrid}>
          {officialDirectories.map(directory => (
            <article className={s.scopePanel} key={directory.href}>
              <h3>{directory.title}</h3>
              <p>{directory.description}</p>
              <a className={s.textLink} href={directory.href}>Open {directory.title}</a>
            </article>
          ))}
        </div>
      </section>
    </ServiceShell>
  );
}
