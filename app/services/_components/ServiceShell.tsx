import Link from 'next/link';
import type { ReactNode } from 'react';
import EditorialPhoto from '@/app/components/EditorialPhoto';
import Icon from '../../components/Icon';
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
      <h2 id="enquiry-title">Plan your private trip</h2>
      <p>Share your approximate dates, the kind of trip you have in mind and anything you want us to consider.</p>
      <p className={s.enquiryNote}><strong>After you get in touch.</strong> We use your priorities to discuss a route and the kinds of planning support that could suit your trip.</p>
      <p className={s.enquiryNote}>The ITO service fee and scope are agreed in writing before paid work begins. Accommodation, guides and transport are separate provider costs.</p>
      <Link className={s.textLink} href="/how-we-work">Read about our process and fees</Link>
      <Link className={s.enquiryHealthLink} href="/services/medical-tourism" prefetch={false}
        aria-labelledby="enquiry-health-title" aria-describedby="enquiry-health-description">
        <span>
          <strong id="enquiry-health-title">Health travel guides</strong>
          <span id="enquiry-health-description">General information on checking providers, reading quotes and preparing for follow-up.</span>
        </span>
        <Icon name="arrow-up-right" size={18} />
      </Link>
    </div>
    <div className={s.enquiryForm}><LeadForm appearance="light" acceptTripContext initialInterest="Tourism" interestOptions={[{ value: 'Tourism', label: 'Private journey planning' }]} /></div>
  </section>;
}

type Guide = { href: string; title: string; copy: string; image?: string; alt?: string; tag: string };

export function ServiceGuides({ title, guides, health = false }: { title: string; guides: Guide[]; health?: boolean }) {
  return <section className={s.section} aria-labelledby="service-guides-title">
    <div className={s.sectionHeading}><div><p className={s.eyebrow}>Explore at your own pace</p><h2 id="service-guides-title">{title}</h2></div><Link className={s.textLink} href={health ? '/blog?topic=health' : '/blog'}>{health ? 'All health journey guides' : 'Search all guides'}</Link></div>
    <div className={`${s.guideGrid} ${health ? s.textGuides : ''}`}>
      {guides.map(guide => <Link href={guide.href} key={guide.href} className={s.guideCard}>
        {guide.image && <EditorialPhoto className={s.guidePhoto} src={guide.image} alt={guide.alt ?? ''} sizes="(max-width: 480px) calc(100vw - 40px), (max-width: 760px) calc(100vw - 64px), (max-width: 1380px) 29vw, 410px" />}
        <p className={s.guideTag}>{guide.tag}</p><h3>{guide.title}</h3><p>{guide.copy}</p><span className={s.guideAction}>Explore the guide</span>
      </Link>)}
    </div>
  </section>;
}
