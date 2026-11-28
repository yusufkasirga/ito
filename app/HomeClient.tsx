'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import SiteHeader from './components/SiteHeader';
import LeadForm from './components/LeadForm';
import ScrollFx from './components/home/ScrollFx';
import { whatsAppUrl } from '@/lib/config';
import s from './Home.module.css';

const slides = [
  { place: 'Istanbul', theme: 'Between two worlds', title: 'A city that stays with you.', photo: '/images/dest/istanbul.jpg', href: '/destinations/istanbul' },
  { place: 'Cappadocia', theme: 'A different kind of dawn', title: 'Make room for wonder.', photo: '/images/dest/cappadocia.jpg', href: '/destinations/cappadocia' },
  { place: 'The Lycian coast', theme: 'Take the slower road', title: 'Less rush. More Türkiye.', photo: '/images/dest/kas.jpg', href: '/destinations/kas' },
];
const films = [
  { name: 'Istanbul', line: 'A city in motion.', photo: '/images/dest/istanbul.jpg', time: 0, stamp: '00:00' },
  { name: 'Cappadocia', line: 'A different kind of dawn.', photo: '/images/hero-cappadocia-1000x1250.jpg', time: 7.8, stamp: '00:07' },
  { name: 'The Bosphorus', line: 'Between two worlds.', photo: '/images/hero-poster-portrait.jpg', time: 18.9, stamp: '00:18' },
];
const destinations = [
  { slug: 'istanbul', name: 'Istanbul', line: 'Layers of history. Life on the water.' },
  { slug: 'cappadocia', name: 'Cappadocia', line: 'Otherworldly landscapes. Your own pace.' },
  { slug: 'bodrum', name: 'Bodrum', line: 'A little blue. A little breathing space.' },
  { slug: 'antalya', name: 'Antalya', line: 'Old town mornings. Mediterranean evenings.' },
];
const plans = {
  private: {
    label: 'A private journey', title: 'A few days. Entirely yours.', image: 'ephesus', caption: 'Ephesus · The Aegean',
    intro: 'An example of how a personal plan comes together. Your route is shaped around the time you have, rather than a fixed package.',
    steps: [
      { title: 'Find your rhythm', copy: 'Share your dates, interests and preferred pace. We discuss what fits, and what is better left for another visit.' },
      { title: 'See the whole picture', copy: 'A suggested route, stays, guides and transfers, with the ITO service fee and provider costs set out separately.' },
      { title: 'Travel with a clear plan', copy: 'Agree the arrangements and a point of contact. Explore with time for the unexpected.' },
    ], href: '/services/tourism', cta: 'Explore private journeys',
  },
  health: {
    label: 'A health journey', title: 'Clarity, before the journey.', image: 'istanbul', caption: 'Istanbul · Türkiye',
    intro: 'Practical planning around your care. The treatment, suitability and recovery advice always come from your licensed medical team.',
    steps: [
      { title: 'Start with the right questions', copy: 'We help organise your questions about credentials, communication, costs and the practicalities of travelling for care.' },
      { title: 'Keep each responsibility clear', copy: 'Your medical team provides the clinical plan. ITO helps coordinate appointments, travel and language support within the agreed scope.' },
      { title: 'Plan around your medical advice', copy: 'Build in the stay and follow-up arrangements advised by your clinician. Sightseeing is considered only if your medical team agrees.' },
    ], href: '/services/medical-tourism', cta: 'Explore health journey support',
  },
};
const questions = [
  { q: 'What do I pay ITO for?', a: 'You pay a service fee for the advice, planning and coordination agreed with you. We explain the scope and fee in writing before paid work begins. Provider costs, including treatment, accommodation and transport, are shown separately.' },
  { q: 'Do clinics pay you to recommend them?', a: 'Our model is paid for by the client, without provider commissions. Ask us how a proposed provider was considered, which checks are relevant and what still needs to be confirmed.' },
  { q: 'Can I combine treatment and sightseeing?', a: 'Only when the timing and activities fit the advice of your treating clinician. We can help with practical planning, but we do not decide whether you are fit to travel, recover or take part in an activity.' },
  { q: 'Can I start before my dates are fixed?', a: 'Yes. Tell us what brings you to Türkiye and roughly when you might travel. We can discuss the next planning step before you commit to arrangements.' },
];
const subscribeMotion = (callback: () => void) => { const media = window.matchMedia('(prefers-reduced-motion: reduce)'); media.addEventListener('change', callback); return () => media.removeEventListener('change', callback); };
const reducedSnapshot = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function PlayIcon() { return <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 3.5v13l11-6.5z" /></svg>; }

/** Small interactive islands share the homepage's editorial visual language. */
export default function HomeClient({ journal }: { journal: ReactNode }) {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [plan, setPlan] = useState<'private' | 'health'>('private');
  const [film, setFilm] = useState<number | null>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);
  const filmOpener = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeMotion, reducedSnapshot, () => true);
  const currentPlan = plans[plan];
  const whatsapp = whatsAppUrl();
  const hasWhatsApp = whatsapp.startsWith('https:');

  useEffect(() => {
    if (!heroRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: .2 });
    observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (paused || hovered || reducedMotion || !inView) return;
    const timer = window.setInterval(() => { if (!document.hidden) setSlide(previous => (previous + 1) % slides.length); }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, reducedMotion, inView]);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (film === null || !dialog) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = oldOverflow;
      filmOpener.current?.focus();
    };
  }, [film]);

  return <div className={s.home}>
    <a className={s.skip} href="#main-content">Skip to content</a>
    <SiteHeader />
    <main id="main-content">
      <ScrollFx />
      <section className={s.opening} aria-labelledby="home-title">
        <div className={s.intro}>
          <div><p className={s.eyebrow}>Your local perspective on Türkiye</p><h1 id="home-title">A journey.<br /><span>More personal.</span></h1></div>
          <div className={s.introAside}><p>Private escapes. Considered health journeys.<br />Independent advice and the details taken care of, with you at the centre.</p><a className={s.inlineLink} href="#your-journey">Find your way with ITO</a></div>
        </div>
        <div ref={heroRef} className={s.hero} role="region" aria-roledescription="carousel" aria-label="A glimpse of Türkiye" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setPaused(true)}>
          {slides.map((item, index) => <div key={item.place} className={`${s.slide} ${slide === index ? s.activeSlide : ''}`} aria-hidden={slide !== index}>
            <Image src={item.photo} alt="" fill sizes="(max-width: 700px) 100vw, 95vw" preload={index === 0} loading={index === 0 ? undefined : 'lazy'} style={{ objectFit: 'cover' }} />
            <div className={s.heroShade} />
            <div className={s.slideCopy}><p>{item.theme}</p><h2>{item.title}</h2><Link href={item.href} tabIndex={slide === index ? 0 : -1}>Discover {item.place}</Link></div>
          </div>)}
          <div className={s.heroTop}><span>Türkiye, through a local lens</span><button type="button" className={s.filmShortcut} onClick={event => { filmOpener.current = event.currentTarget; setFilm(0); }}><PlayIcon /> Watch the film</button></div>
          <div className={s.sliderControls}>
            <div className={s.slideChoices} aria-label="Choose a scene">{slides.map((item, index) => <button key={item.place} type="button" aria-label={`Show ${item.place}`} aria-pressed={slide === index} onClick={() => { setSlide(index); setPaused(true); }}><span />{index === 2 ? 'Kaş' : item.place}</button>)}</div>
            <button type="button" className={s.pause} aria-label={reducedMotion ? 'Next scene' : paused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => { if (reducedMotion) { setSlide((slide + 1) % slides.length); } else setPaused(!paused); }}>{paused || reducedMotion ? <PlayIcon /> : <span aria-hidden="true">Ⅱ</span>}</button>
          </div>
        </div>
        <div className={s.belowHero}><span>Thoughtful planning. A place to feel connected.</span><span>Client-paid service fee · No provider commissions</span></div>
      </section>

      <section className={`${s.section} ${s.journeys}`} id="your-journey" aria-labelledby="journeys-title">
        <div className={s.sectionHead} data-reveal><div><p className={s.eyebrow}>Begin with what brings you here</p><h2 id="journeys-title">Your reason to travel.<br /><span>Our place to begin.</span></h2></div><p>One country. Many personal reasons to visit.<br />Choose the support that feels right for you.</p></div>
        <div className={s.journeyGrid}>
          <Link className={s.journeyCard} href="/services/tourism" data-reveal><div className={s.journeyPhoto}><Image src="/images/dest/antalya.jpg" alt="Antalya's old harbour on the Mediterranean" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: 'cover' }} /><span>Explore at your own pace</span></div><div className={s.journeyBody}><div><p className={s.eyebrow}>Private journeys</p><h3>Türkiye, your way.</h3></div><p>Places, stays and experiences brought together around your interests.</p><span className={s.cardCta}>Discover private journeys</span></div></Link>
          <Link className={`${s.journeyCard} ${s.healthCard}`} href="/services/medical-tourism" data-reveal><div className={s.journeyPhoto}><Image src="/images/home/galata-tower.jpg" alt="Istanbul's Galata neighbourhood" fill sizes="(max-width: 700px) 100vw, 50vw" style={{ objectFit: 'cover' }} /><span>Plan with a little more clarity</span></div><div className={s.journeyBody}><div><p className={s.eyebrow}>Health journeys</p><h3>A considered next step.</h3></div><p>Independent practical support around your provider, appointments and stay.</p><span className={s.cardCta}>Discover health journey support</span></div></Link>
        </div>
        <p className={s.scopeNote}>ITO advises and coordinates. Your licensed medical team is responsible for assessment, treatment and clinical follow-up.</p>
      </section>

      <section className={s.films} aria-labelledby="films-title">
        <div className={s.filmInner}>
          <div className={s.sectionHead} data-reveal><div><p className={s.eyebrow}>A little closer</p><h2 id="films-title">Some places<br /><span>are better felt.</span></h2></div><p>A glimpse of what is waiting.<br />One film. Three ways in.</p></div>
          <div className={s.filmGrid}>{films.map((item, index) => <div key={item.name} className={s.filmItem} data-reveal><button type="button" className={s.filmFrame} aria-label={`Watch the Türkiye film from ${item.name}`} onClick={event => { filmOpener.current = event.currentTarget; setFilm(index); }}><Image src={item.photo} alt="" fill sizes="(max-width: 700px) 85vw, 40vw" style={{ objectFit: 'cover' }} /><span className={s.frameLine} /><span className={s.filmTag}>A moment in {item.name}</span><span className={s.filmCaption}><strong>{item.name}</strong><span>{item.line}</span><span className={s.playCircle}><PlayIcon /></span></span></button><div className={s.filmMeta}><span>Watch this scene</span><span>Start at {item.stamp}</span></div></div>)}</div>
        </div>
      </section>

      <section className={`${s.section} ${s.planning}`} id="how-it-works" aria-labelledby="planning-title">
        <div className={s.sectionHead} data-reveal><div><p className={s.eyebrow}>From possibility to a personal plan</p><h2 id="planning-title">The details matter.<br /><span>So do you.</span></h2></div><Link className={s.inlineLink} href="/how-we-work">How we work together</Link></div>
        <div className={s.planTabs} role="tablist" aria-label="Explore your planning journey">{(Object.keys(plans) as Array<keyof typeof plans>).map(key => <button key={key} id={`plan-tab-${key}`} type="button" role="tab" aria-selected={key === plan} aria-controls="plan-panel" tabIndex={key === plan ? 0 : -1} onClick={() => setPlan(key)} onKeyDown={event => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const next = event.key === 'Home' ? 'private' : event.key === 'End' ? 'health' : plan === 'private' ? 'health' : 'private'; setPlan(next); document.getElementById(`plan-tab-${next}`)?.focus(); } }}>{plans[key].label}</button>)}</div>
        <div className={s.planPanel} id="plan-panel" role="tabpanel" aria-labelledby={`plan-tab-${plan}`} tabIndex={0}>
          <div className={s.planPhoto}><Image src={`/images/dest/${currentPlan.image}.jpg`} alt={currentPlan.caption} fill sizes="(max-width: 900px) 100vw, 45vw" style={{ objectFit: 'cover' }} /><span>{currentPlan.caption}</span></div>
          <div className={s.planBody} key={plan}><p className={s.eyebrow}>An example of the process</p><h3>{currentPlan.title}</h3><p className={s.planIntro}>{currentPlan.intro}</p><ol className={s.planSteps}>{currentPlan.steps.map(step => <li key={step.title}><h4>{step.title}</h4><p>{step.copy}</p></li>)}</ol><Link className={s.inlineLink} href={currentPlan.href}>{currentPlan.cta}</Link></div>
        </div>
      </section>

      <section className={`${s.section} ${s.destinations}`} id="experiences" aria-labelledby="destinations-title">
        <div className={s.sectionHead} data-reveal><div><p className={s.eyebrow}>Follow your curiosity</p><h2 id="destinations-title">Where will<br /><span>Türkiye take you?</span></h2></div><Link className={s.inlineLink} href="/all-turkiye-destinations">Explore every destination</Link></div>
        <div className={s.destinationRail} aria-label="Destination guides">{destinations.map(item => <Link key={item.slug} className={s.destinationCard} href={`/destinations/${item.slug}`}><div className={s.destinationPhoto}><Image src={`/images/dest/${item.slug}.jpg`} alt="" fill sizes="(max-width: 700px) 75vw, 25vw" style={{ objectFit: 'cover' }} /><span>Explore the guide</span></div><h3>{item.name}</h3><p>{item.line}</p></Link>)}</div>
      </section>

      <section className={s.principles} aria-labelledby="principles-title"><div className={s.principlesInner}><div data-reveal><p className={s.eyebrow}>A personal service. A clear relationship.</p><h2 id="principles-title">On your side.<br /><span>From the start.</span></h2><p>Good planning begins with knowing who does what, how decisions are made and what you are paying for.</p><Link className={s.inlineLink} href="/about">Get to know ITO</Link></div><div className={s.principleList}><details open><summary>A fee agreed with you<span aria-hidden="true">+</span></summary><p>You pay ITO a service fee for the agreed scope. We set it out in writing before paid work begins, separately from the costs of your providers.</p></details><details><summary>Questions before recommendations<span aria-hidden="true">+</span></summary><p>We help you understand the options and ask useful questions. <Link href="/standard">Read our provider selection approach</Link> and the checks to discuss before making a decision.</p></details><details><summary>Clear clinical responsibilities<span aria-hidden="true">+</span></summary><p>Medical assessment, consent, treatment and recovery advice remain with your licensed medical team. ITO supports the practical journey around that care.</p></details></div></div></section>

      {journal}

      <section className={`${s.section} ${s.faq}`} aria-labelledby="faq-title"><div><p className={s.eyebrow}>A few things you might ask</p><h2 id="faq-title">Before<br /><span>we begin.</span></h2></div><div className={s.faqList}>{questions.map(item => <details key={item.q}><summary>{item.q}<span aria-hidden="true">+</span></summary><p>{item.a}</p></details>)}</div></section>

      <section className={`${s.section} ${s.contact}`} id="contact" aria-labelledby="contact-title"><div data-reveal><p className={s.eyebrow}>Every good journey starts somewhere</p><h2 id="contact-title">Tell us<br /><span>your Türkiye.</span></h2><p className={s.contactIntro}>An idea, a question, a place you have always wanted to see. Let’s find your starting point.</p><a className={s.inlineLink} href={hasWhatsApp ? whatsapp : '/contact'} target={hasWhatsApp ? '_blank' : undefined} rel="noopener noreferrer" data-wa-source="home_contact">{hasWhatsApp ? 'Prefer WhatsApp? Message our team' : 'See contact options'}</a><p className={s.safety}>Please leave medical records, ID documents and payment details out of your first enquiry.</p></div><div className={s.form}><LeadForm interestOptions={[{ value: 'Tourism', label: 'Private journey' }, { value: 'Medical Tourism', label: 'Health journey support' }, { value: 'Other', label: 'Another enquiry' }]} /></div></section>

      <section className={s.closing} aria-labelledby="closing-title"><Image src="/images/dest/antalya.jpg" alt="Antalya harbour beside the Mediterranean" fill sizes="100vw" style={{ objectFit: 'cover' }} /><div className={s.closingShade} /><div><p className={s.eyebrow}>Itinerary of Türkiye</p><h2 id="closing-title">A different perspective.<br />A journey that feels like you.</h2><a className={s.button} href="#contact">Meet your Türkiye</a></div></section>
    </main>
    <footer className={s.footer}><div className={s.footerTop}><Link className={s.footerBrand} href="/" aria-label="Itinerary of Türkiye home">ito.<span>ITINERARY OF<br />TÜRKİYE</span></Link><div><p>A local perspective.<br />A more personal journey.</p><a href="mailto:info@itineraryofturkiye.com">info@itineraryofturkiye.com</a></div><nav aria-label="Explore ITO"><Link href="/services/tourism">Private journeys</Link><Link href="/services/medical-tourism">Health journeys</Link><Link href="/blog">Guides</Link><Link href="/how-we-work">How we work</Link><Link href="/editorial-policy">Editorial policy</Link></nav></div><div className={s.footerBottom}><span>© {new Date().getUTCFullYear()} Itinerary of Türkiye</span><a href="https://www.instagram.com/itineraryofturkiye" target="_blank" rel="noopener noreferrer">Instagram</a><nav aria-label="Legal policies"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/legal-notice">Legal notice</Link></nav></div></footer>
    {film !== null && <dialog ref={dialogRef} className={s.filmDialog} aria-labelledby="film-title" onCancel={() => setFilm(null)} onClick={event => { if (event.target === event.currentTarget) setFilm(null); }}><div className={s.filmDialogTop}><h2 id="film-title">A little closer to Türkiye · {films[film].name}</h2><button type="button" autoFocus onClick={() => setFilm(null)} aria-label="Close film">Close <span aria-hidden="true">×</span></button></div><video key={film} ref={filmRef} controls autoPlay playsInline preload="metadata" poster={films[film].photo} onLoadedMetadata={() => { if (filmRef.current) filmRef.current.currentTime = films[film].time; }}><source src="/videos/hero-turkiye-1080p.mp4" type="video/mp4" />Your browser does not support this film.</video><p>A visual journey through Istanbul and Cappadocia. Use the video controls to pause or explore.</p></dialog>}
  </div>;
}
