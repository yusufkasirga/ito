import Link from 'next/link';
import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/config';
import { homeText } from '@/lib/i18n/home/en';
import EditorialPhoto from '@/app/(en)/components/EditorialPhoto';
import { ServiceBreadcrumb, ServiceShell } from '@/app/(en)/services/_components/ServiceShell';
import s from '@/app/(en)/services/_components/ServicePages.module.css';

export const metadata: Metadata = {
  title: 'How ITO Works — Planning, Responsibilities & Service Fees',
  description: 'Understand ITO’s client-paid planning process for private trips: agreed scope, a fixed fee for each service level, separate provider costs and practical responsibilities.',
  alternates: { canonical: `${SITE_URL}/how-we-work` },
};

/** Names and fees come from the homepage levels, so the two pages cannot disagree. */
const levels = homeText.service.levels;

export default function HowWeWorkPage() {
  return <ServiceShell>
    <section className={`${s.wrap} ${s.hero}`} aria-labelledby="process-title">
      <ServiceBreadcrumb current="How ITO works" />
      <div className={s.privateHero}>
        <div className={s.heroCopy}><p className={s.eyebrow}>A clear agreement before paid work begins</p><h1 id="process-title">How ITO works.<br /><span>What you are paying for.</span></h1><p className={s.lede}>You pay ITO for independent planning and practical coordination for your private trip to Türkiye. You choose a service level, and each level has its own fixed fee. We agree the work, responsibilities and fee with you in writing before paid work starts.</p><div className={s.heroActions}><Link className={s.primary} href="/contact">Ask for scope and fees</Link><a className={s.textLink} href="#service-fee">See the fee for each level</a></div><p className={s.feeLine}>Provider costs are separate from the ITO fee. Health travel articles are available as general information.</p></div>
        <EditorialPhoto className={s.heroPhoto} src="/images/dest/bodrum.jpg" alt="A sailboat with Bodrum Castle beyond" caption="Bodrum harbour, Türkiye" position="50% 72%" sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 760px) calc(100vw - 64px), (max-width: 1380px) 43vw, 552px" priority />
      </div>
    </section>

    <section className={`${s.wrap} ${s.atAGlance}`} aria-label="The service relationship at a glance">
      <div><h2>Paid by the client</h2><p>You pay a fixed fee for the service level you choose, never a percentage. ITO does not receive commissions from providers we recommend.</p></div>
      <div><h2>A written scope</h2><p>The proposal sets out the agreed work, delivery arrangements, responsibilities and fee so you can decide whether to proceed.</p></div>
      <div><h2>Separate provider costs</h2><p>Accommodation, guides and transport services have their own quotes, availability and terms.</p></div>
    </section>

    <section id="the-process" className={s.section} aria-labelledby="steps-title"><div className={s.sectionHeading}><div><p className={s.eyebrow}>From an enquiry to agreed work</p><h2 id="steps-title">Begin with the visit.<br /><span>Define the support.</span></h2></div></div><ol className={s.stepGrid}>
      <li><h3>Share your starting point</h3><p>Tell us why you are visiting, your possible dates, who is travelling and the practical questions you would like help with. Your first enquiry does not need medical records, identity documents or payment details.</p></li>
      <li><h3>Define the work together</h3><p>Discuss what you need ITO to research, prepare or coordinate. The written proposal identifies what is included, what needs provider confirmation and what remains your responsibility.</p></li>
      <li><h3>Agree before proceeding</h3><p>Confirm the scope, the fixed fee for your service level, delivery arrangements and terms before paid work begins. If your requirements change, additional work and its fee are discussed and agreed before it starts.</p></li>
    </ol></section>

    <section id="service-fee" className={`${s.section} ${s.example}`} aria-labelledby="fee-title"><div className={s.exampleIntro}><p className={s.eyebrow}>A fixed fee for each service level</p><h2 id="fee-title">You choose the level.<br /><span>The level sets the fee.</span></h2><p>Think of it as choosing a cabin on the same flight. The destination stays the same, and what changes is how much of the trip ITO takes care of. The fee is fixed, never a percentage of what you spend, and agreed in writing before any work starts. Fees are in US dollars.</p><Link className={s.textLink} href="/#service">Compare what each level includes</Link></div><div className={s.brief}><div className={s.briefTop}><h3>Service levels and fees</h3></div><dl>
      {levels.map((level) => <div key={level.name}><dt>{level.name}<br />{level.price}</dt><dd>{level.who}</dd></div>)}
      <div><dt>Beyond Private</dt><dd>Something larger than Private is quoted individually, and the fee is agreed in writing before work starts.</dd></div>
      <div><dt>Not in the ITO fee</dt><dd>Accommodation, guides, transport and other provider costs. You pay those providers directly.</dd></div>
    </dl></div></section>

    <section className={`${s.section} ${s.process}`} aria-labelledby="agreement-title"><div className={s.sectionHeading}><div><p className={s.eyebrow}>Keep the financial picture clear</p><h2 id="agreement-title">The ITO fee.<br /><span>The provider costs.</span></h2></div></div><div className={s.scopeGrid}>
      <div className={s.scopePanel}><h3>In your ITO proposal</h3><ul><li>The planning or coordination work you are commissioning, including its limits.</li><li>The fixed fee for your service level, what it covers and the applicable payment and change arrangements.</li><li>The agreed outputs, delivery dates and communication arrangements.</li><li>The responsibilities of ITO, you and the relevant providers.</li></ul></div>
      <div className={s.scopePanel}><h3>In provider quotes and terms</h3><ul><li>Charges for accommodation, transport, guides or activities.</li><li>What the particular provider includes and what would cost extra.</li><li>Availability, payment arrangements and the provider&apos;s change or cancellation terms.</li><li>Questions that still need the provider&apos;s written confirmation before you commit.</li></ul>
        <h4>Checking the currency of a provider quote</h4>
        <p>Ask what currency the provider will charge for the deposit and balance. If either amount is converted, ask which rate applies and when. Check the amount, currency and fees on the written payment request.</p>
      </div>
    </div>
      <div className={s.feeBand}><div><h3>Comparing two private journey proposals</h3><p>Use the same dates, group size and travel days. List planning fees, accommodation, vehicle and guide hours, admission and cancellation terms separately. Check who books each item and who receives each payment before comparing the route and pace.</p></div></div>
    </section>

    <section className={`${s.section} ${s.example}`} aria-labelledby="brief-title"><div className={s.exampleIntro}><p className={s.eyebrow}>An example of a planning deliverable</p><h2 id="brief-title">A brief you can<br /><span>make decisions with.</span></h2><p>A written brief can bring the options, open questions and next steps together so you can see what has been agreed.</p><p className={s.exampleNote}>Illustrative format only. This is a sample of a planning brief, not a booked itinerary or fixed service package. Your deliverable is defined by your written scope.</p></div><div className={s.brief}><div className={s.briefTop}><h3>Your visit brief</h3><span className={s.exampleTag}>Illustrative example</span></div><dl>
      <div><dt>Your priorities</dt><dd>The purpose of the visit, possible dates, preferences and practical requirements.</dd></div>
      <div><dt>Options to consider</dt><dd>A proposed route or practical coordination options, with the relevant provider information and separate costs.</dd></div>
      <div><dt>Open questions</dt><dd>Availability, written quotes and other information still awaiting confirmation from the responsible provider.</dd></div>
      <div><dt>Next decisions</dt><dd>What you want to proceed with, who is responsible and what needs to happen next.</dd></div>
    </dl></div></section>

    <section className={`${s.section} ${s.process}`} aria-labelledby="responsibilities-title"><div className={s.sectionHeading}><div><p className={s.eyebrow}>Who does what</p><h2 id="responsibilities-title">Clear roles<br /><span>throughout the visit.</span></h2></div></div><div className={s.stepGrid}>
      <div><h3>ITO</h3><p>Independent practical advice, planning and coordination within the written scope. Provider review questions and limits are explained in our <Link className={s.textLink} href="/standard">provider review criteria</Link>.</p></div>
      <div><h3>You</h3><p>Your preferences, decisions and approval of the arrangements you choose. Read the written scope and relevant provider terms, and ask about anything that remains unclear.</p></div>
      <div><h3>Your providers</h3><p>Delivery of their agreed services, subject to their written quotes and terms.</p></div>
    </div></section>

    <section className={s.section} aria-labelledby="support-title"><div className={s.sectionHeading}><div><p className={s.eyebrow}>Explore the support relevant to you</p><h2 id="support-title">Your reason to visit.<br /><span>Your planning scope.</span></h2></div></div><div className={s.scopeGrid}>
      <div className={s.scopePanel}><h3>Private journeys</h3><p className={s.lede}>Consider a route, stay options and experiences around your interests and preferred pace.</p><Link className={s.textLink} href="/services/tourism">Explore private journey planning</Link></div>
      <div className={s.scopePanel}><h3>Health travel guides</h3><p className={s.lede}>Read general guidance on provider registers, quotes and questions for your own licensed clinical team.</p><Link className={s.textLink} href="/services/medical-tourism">Browse health travel guides</Link></div>
    </div><div className={s.feeBand}><div><h3>Want to understand the scope first?</h3><p>Share the private trip you are planning and the support you are considering. Ask what ITO would handle, what it would deliver and which service level fits.</p></div><div><Link className={s.primary} href="/contact">Ask for scope and fees</Link><p><Link className={s.textLink} href="/standard">Read our service commitments</Link></p></div></div></section>
  </ServiceShell>;
}
