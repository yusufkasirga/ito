import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import SiteHeader from '../../components/SiteHeader';
import LeadForm from '../../components/LeadForm';
import s from './ServicePages.module.css';

export function ServiceShell({ children }: { children: ReactNode }) {
  return <div className={s.shell}>
    <a href="#service-content" className={s.skip}>Skip to content</a>
    <SiteHeader />
    <main id="service-content" className={s.main} tabIndex={-1}>{children}</main>
    <footer className={s.footer}>
      <Link href="/" className={s.footerBrand} aria-label="Itinerary of Türkiye home">ito.</Link>
      <p>A local perspective.<br />A more personal journey.</p>
      <nav aria-label="About our service"><Link href="/how-we-work">How ITO works</Link><Link href="/about">About ITO</Link><Link href="/legal-notice">Company details</Link><Link href="/privacy">Privacy</Link></nav>
    </footer>
  </div>;
}

export function ServiceBreadcrumb({ current }: { current: string }) {
  return <nav className={s.breadcrumb} aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li><li aria-current="page">{current}</li></ol></nav>;
}

export function ServiceEnquiry() {
  return <section id="enquire" className={s.enquiry} aria-labelledby="enquiry-title">
    <div className={s.enquiryIntro}>
      <p className={s.eyebrow}>A simple place to begin</p>
      <h2 id="enquiry-title">Tell us your kind of Türkiye.</h2>
      <p>Your interests, possible dates and preferred pace are enough to start a conversation. We can work out the planning scope together.</p>
      <p className={s.enquiryNote}>The ITO service fee and scope are agreed in writing before paid work begins. Accommodation, guides and transport are separate provider costs.</p>
      <Link className={s.textLink} href="/how-we-work">Read about our process and fees</Link>
    </div>
    <div className={s.enquiryForm}><LeadForm initialInterest="Tourism" interestOptions={[{ value: 'Tourism', label: 'Private journey planning' }]} /></div>
  </section>;
}

type Guide = { href: string; title: string; copy: string; image?: string; alt?: string; tag: string };

export function ServiceGuides({ title, guides, health = false }: { title: string; guides: Guide[]; health?: boolean }) {
  return <section className={s.section} aria-labelledby="service-guides-title">
    <div className={s.sectionHeading}><div><p className={s.eyebrow}>Explore at your own pace</p><h2 id="service-guides-title">{title}</h2></div><Link className={s.textLink} href={health ? '/blog?topic=health' : '/blog'}>{health ? 'All health journey guides' : 'Search all guides'}</Link></div>
    <div className={`${s.guideGrid} ${health ? s.textGuides : ''}`}>
      {guides.map(guide => <Link href={guide.href} key={guide.href} className={s.guideCard}>
        {guide.image && <div className={s.guidePhoto}><Image src={guide.image} alt={guide.alt || ''} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectFit: 'cover' }} /></div>}
        <p className={s.guideTag}>{guide.tag}</p><h3>{guide.title}</h3><p>{guide.copy}</p><span className={s.guideAction}>Explore the guide</span>
      </Link>)}
    </div>
  </section>;
}
