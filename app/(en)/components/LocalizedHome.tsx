import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from './SiteHeader';
import LeadForm from './LeadForm';
import { getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import styles from './LocalizedHome.module.css';

const placePhotos = ['/images/dest/istanbul.jpg', '/images/dest/cappadocia.jpg', '/images/dest/antalya.jpg'];

/**
 * Home page of every language but English. The text comes from
 * lib/i18n/messages/<code>.ts; the layout follows the direction of the language.
 */
export default function LocalizedHome({ locale }: { locale: string }) {
  const messages = getMessages(locale);
  const t = messages?.home;
  if (!messages || !t) throw new Error(`No home page text for "${locale}" in lib/i18n/messages`);
  const tag = getLocale(locale)?.tag ?? locale;
  const english = <span className={styles.language} lang="en">English</span>;
  return <div className={styles.home} lang={tag} id="top">
    <a className={styles.skip} href="#localized-main">{t.skip}</a>
    <SiteHeader locale={locale} />
    <main id="localized-main" tabIndex={-1}>
      <div className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="localized-title">
          <div className={styles.heroCopy}><p className={styles.eyebrow}>{t.eyebrow}</p><h1 id="localized-title">{t.title}</h1><p>{t.intro}</p>
            <Link className={styles.browse} href={t.browseHref}>{t.browse}<span className={styles.arrow} aria-hidden="true">↗</span></Link>
          </div>
          <figure className={styles.heroPhoto}><Image src="/images/dest/istanbul.jpg" alt={t.photoAlt} fill preload sizes="(max-width: 760px) 100vw, 48vw" /><figcaption>{t.caption}</figcaption></figure>
        </section>
        <section className={styles.searchSection} aria-label={t.searchLabel ?? t.moreGuides}>
          {t.searchLabel && <>
            <form action={`/${locale}/blog`} method="get" className={styles.search} role="search"><label htmlFor="localized-guide-query">{t.searchLabel}</label><div><input id="localized-guide-query" name="q" type="search" maxLength={160} placeholder={t.searchPlaceholder} aria-describedby="localized-search-help" /><button type="submit">{t.searchButton}</button></div></form>
            <p id="localized-search-help">{t.searchHelp}</p>
          </>}
          <Link className={styles.moreGuides} href="/blog">{t.moreGuides}{english}</Link>
        </section>
        <section className={styles.section} aria-labelledby="localized-planning-title">
          <div className={styles.sectionHeading}><h2 id="localized-planning-title">{t.planningTitle}</h2><p>{t.planningIntro}</p></div>
          <div className={styles.planning}>
            <article id="tourism"><span className={styles.number} aria-hidden="true">01</span><h3>{t.tourismTitle}</h3><p>{t.tourismCopy}</p><Link href="/services/tourism">{t.tourismAction}<span className={styles.language} lang="en">English</span></Link></article>
            <article id="health"><span className={styles.number} aria-hidden="true">02</span><h3>{t.healthTitle}</h3><p>{t.healthCopy}</p><Link href="/services/medical-tourism" hrefLang="en">{t.healthAction}<span className={styles.language} lang="en">English</span></Link><Link className={styles.secondary} href={t.healthGuide.href} hrefLang={t.healthGuide.english ? 'en' : tag}>{t.healthGuide.label}{t.healthGuide.english && <span className={styles.language} lang="en">English</span>}</Link></article>
          </div>
        </section>
        <nav className={styles.section} aria-labelledby="localized-essentials-title"><h2 id="localized-essentials-title">{t.essentialsTitle}</h2><div className={styles.essentials}>{t.essentials.map(item => <Link href={item.href} key={item.label} prefetch={false}><strong>{item.label}</strong><span>{item.description}</span>{item.english && <span className={styles.language} lang="en">English</span>}</Link>)}</div></nav>
        <section className={styles.section} aria-labelledby="localized-places-title"><h2 id="localized-places-title">{t.placesTitle}</h2><div className={styles.places}>{t.places.map((place, index) => <Link href={place.href} key={place.label} className={styles.place}><div className={styles.placePhoto}><Image src={placePhotos[index]} alt="" fill sizes="(max-width: 600px) 100vw, 33vw" /></div><div className={styles.placeCopy}><h3>{place.label}</h3><p>{place.description}</p>{place.english && <span className={styles.language} lang="en">English</span>}</div></Link>)}</div></section>
        <section className={`${styles.section} ${styles.process}`} id="how-it-works" aria-labelledby="localized-process-title"><h2 id="localized-process-title">{t.processTitle}</h2><ol>{t.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol><Link href="/how-we-work">{t.processLink}<span className={styles.language} lang="en">English</span></Link></section>
        <section className={styles.about} id="about" aria-labelledby="localized-about-title"><div><h2 id="localized-about-title">{t.aboutTitle}</h2><p>{t.aboutCopy}</p></div><Link href={t.aboutHref}>{t.aboutLink}{t.aboutEnglish && english}<span className={styles.arrow} aria-hidden="true">↗</span></Link></section>
        <section className={`${styles.section} ${styles.contact}`} id="contact" aria-labelledby="localized-contact-title"><div><h2 id="localized-contact-title">{t.contactTitle}</h2><p>{t.contactCopy}</p><p className={styles.note}>{t.contactNote}</p></div><LeadForm locale={locale} messages={messages.leadForm} appearance="light" interestOptions={[{ value: 'Tourism', label: t.privateInterest }, { value: 'Other', label: t.otherInterest }]} /></section>
        <footer className={styles.footer}><Link href={`/${locale}`} aria-label="Itinerary of Türkiye" dir="ltr">ito.</Link><nav aria-label={t.footerLabel}><Link href={t.aboutHref}>{t.aboutTitle}{t.aboutEnglish && english}</Link>{t.footerLinks.map(link => <Link href={link.href} key={link.href}>{link.label}{link.english && english}</Link>)}</nav><small dir="ltr">© {new Date().getUTCFullYear()} Itinerary of Türkiye</small></footer>
      </div>
    </main>
  </div>;
}
