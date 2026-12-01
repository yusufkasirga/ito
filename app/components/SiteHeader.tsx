'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { whatsAppUrl } from '@/lib/config';
import Icon from './Icon';
import styles from './SiteHeader.module.css';

type Locale = 'en' | 'de' | 'ru';
type GroupId = 'first' | 'private' | 'health' | 'destinations' | 'guides' | 'about';
type NavigationLink = { label: string; href: string; description?: string };
type NavigationGroup = NavigationLink & {
  id: GroupId;
  description: string;
  overview: string;
  links: NavigationLink[];
  feature?: NavigationLink & { image?: string };
};

const copy = {
  en: { contact: 'Plan your visit', language: 'Language', navigation: 'Main navigation', open: 'Open menu', close: 'Close menu', menu: 'Explore ITO', search: 'Search guides', guideTopics: 'Blog and guide topics', help: 'Urgent help' },
  de: { contact: 'Aufenthalt planen', language: 'Sprache', navigation: 'Hauptnavigation', open: 'Menü öffnen', close: 'Menü schließen', menu: 'Ihr Weg in die Türkei', search: 'Ratgeber suchen', guideTopics: 'Themen in Blog und Ratgebern', help: 'Hilfe im Notfall' },
  ru: { contact: 'Спланировать визит', language: 'Язык', navigation: 'Основная навигация', open: 'Открыть меню', close: 'Закрыть меню', menu: 'Ваш путь в Турцию', search: 'Поиск путеводителей', guideTopics: 'Темы блога и путеводителей', help: 'Экстренная помощь' },
};

const languages: { locale: Locale; label: string; short: string }[] = [
  { locale: 'en', label: 'English', short: 'EN' },
  { locale: 'de', label: 'Deutsch', short: 'DE' },
  { locale: 'ru', label: 'Русский', short: 'RU' },
];

const englishGroups: NavigationGroup[] = [
  {
    id: 'first', label: 'First visit', href: '/#first-visit',
    description: 'Start with the decisions that make your arrival and first few days easier.',
    overview: 'Start here',
    links: [
      { label: 'Visa & entry', description: 'Find the checks to make for your passport.', href: '/blog/turkey-visa-travel-requirements-2026' },
      { label: 'Airport to your hotel', description: 'Compare Istanbul airport transfers.', href: '/blog/istanbul-airport-transfer' },
      { label: 'Trip costs', description: 'See an example travel budget.', href: '/blog/turkey-trip-cost-2026' },
      { label: 'SIM & mobile data', description: 'Get connected when you arrive.', href: '/blog/turkiye-mobile-data-sim-esim-visitors' },
    ],
    feature: { label: 'Your first days in Istanbul', description: 'See routes for three, five or seven days.', href: '/blog/istanbul-itinerary-3-5-7-days', image: '/images/dest/istanbul.jpg' },
  },
  {
    id: 'private', label: 'Private journeys', href: '/services/tourism',
    description: 'Shape a route around your interests, your dates and the pace you enjoy.',
    overview: 'Explore private planning',
    links: [
      { label: 'Service fee & scope', description: 'See how ITO charges for planning.', href: '/how-we-work' },
      { label: 'Where to stay', description: 'Compare the main bases in Cappadocia.', href: '/blog/cappadocia-where-to-stay-base-town' },
      { label: 'When to visit', description: 'Find a season that fits your trip.', href: '/blog?topic=seasons' },
      { label: 'Food & experiences', description: 'Explore the things you could plan around.', href: '/blog?topic=experiences' },
    ],
    feature: { label: 'See a sample itinerary brief', description: 'Get a feel for what you receive.', href: '/services/tourism#example-plan', image: '/images/dest/kas.jpg' },
  },
  {
    id: 'health', label: 'Health tourism', href: '/services/medical-tourism',
    description: 'Use independent guides to prepare questions, find official registers and read a quote.',
    overview: 'Browse health tourism guides',
    links: [
      { label: 'Check a clinic', description: 'Know which provider details to verify.', href: '/blog/verify-clinic-in-turkey' },
      { label: 'Read a written quote', description: 'Review the costs and what they include.', href: '/services/reading-medical-quote-turkey' },
      { label: 'Plan for follow-up at home', description: 'Know what to discuss before you travel.', href: '/blog/medical-aftercare-abroad-turkey' },
      { label: 'Patient rights & privacy', description: 'Find guides on rights and records.', href: '/blog?topic=health&focus=rights' },
    ],
    feature: { label: 'Prepare for a health journey', description: 'Use the pre-travel planning checklist.', href: '/blog/medical-travel-turkey-planning-checklist', image: '/images/home/galata-tower.jpg' },
  },
  {
    id: 'destinations', label: 'Destinations', href: '/all-turkiye-destinations',
    description: 'Find the right base for the pace, places and experiences you have in mind.',
    overview: 'Explore all destinations',
    links: [
      { label: 'Istanbul', href: '/destinations/istanbul' },
      { label: 'Cappadocia', href: '/destinations/cappadocia' },
      { label: 'Antalya', href: '/destinations/antalya' },
      { label: 'Bodrum', href: '/destinations/bodrum' },
      { label: 'Ephesus', href: '/destinations/ephesus' },
    ],
    feature: { label: 'Compare destinations', description: 'Weigh two places side by side.', href: '/destinations/compare', image: '/images/dest/cappadocia.jpg' },
  },
  {
    id: 'guides', label: 'Blog & guides', href: '/blog',
    description: 'Find a practical answer or browse the complete collection by topic.',
    overview: 'Browse all articles',
    links: [
      { label: copy.en.search, href: '/blog#guide-search' },
      { label: 'Health tourism guides', href: '/blog?topic=health' },
      { label: 'Destinations & itineraries', href: '/blog?topic=destinations' },
      { label: 'Stays & experiences', href: '/blog?topic=experiences' },
      { label: 'Before you travel', href: '/blog?topic=planning' },
      { label: 'Seasons & events', href: '/blog?topic=seasons' },
      { label: 'Business & living', href: '/blog?topic=business' },
      { label: 'Reference library', href: '/blog?collection=references' },
    ],
    feature: { label: 'Accessible travel in Türkiye', description: 'Plan around mobility and access needs.', href: '/blog/accessible-travel-turkey', image: '/images/hero-tram-1000x1250.jpg' },
  },
  {
    id: 'about', label: 'About ITO', href: '/about',
    description: 'See how we plan private trips and publish our guides.',
    overview: 'Meet ITO',
    links: [
      { label: 'Provider review criteria', href: '/standard' },
      { label: 'Editorial policy', href: '/editorial-policy' },
      { label: 'Company details', href: '/legal-notice' },
      { label: 'Contact ITO', href: '/contact' },
    ],
    feature: { label: 'How the service fee works', description: 'See what you pay ITO for and which costs go to providers.', href: '/how-we-work' },
  },
];

// Keep a subpage only when the corresponding translation exists.
const translatedPages: Record<string, Locale[]> = {
  '/': ['en', 'de', 'ru'],
  '/about': ['en', 'de', 'ru'],
  '/services': ['en', 'de', 'ru'],
  '/future-services': ['en', 'de', 'ru'],
  '/blog': ['en', 'de', 'ru'],
  '/testimonials': ['en', 'de'],
  '/privacy': ['en', 'de'],
  '/terms': ['en', 'de'],
  '/links': ['en', 'de'],
};

function languageHref(pathname: string, target: Locale) {
  const currentLocale = /^\/de(?=\/|$)/.test(pathname) ? 'de' : /^\/ru(?=\/|$)/.test(pathname) ? 'ru' : /^\/(zh-cn|ko|es)(?=\/|$)/.test(pathname) ? null : 'en';
  if (target === currentLocale) return pathname;
  const page = pathname.replace(/^\/(de|ru)(?=\/|$)/, '') || '/';
  const translatedPage = translatedPages[page]?.includes(target) ? page : '/';
  const home = target === 'en' ? '' : `/${target}`;
  return translatedPage === '/' ? home || '/' : `${home}${translatedPage}`;
}

function navigationGroups(locale: Locale): NavigationGroup[] {
  if (locale === 'en') return englishGroups;

  const text = (de: string, ru: string) => locale === 'de' ? de : ru;
  const translated = (path: string) => translatedPages[path]?.includes(locale) ? `/${locale}${path}` : path;
  const blogHref = translated('/blog');
  return [
    {
      id: 'private', label: text('Private Reisen', 'Частные поездки'), href: '/services/tourism',
      description: text('Eine Reise nach Ihren Interessen, Ihrer Zeit und Ihrem Tempo.', 'Поездка с учётом ваших интересов, времени и ритма.'),
      overview: text('Private Reisen entdecken', 'О частных поездках'),
      links: [
        { label: text('Reiseziele entdecken', 'Куда поехать'), href: '/all-turkiye-destinations' },
        { label: text('Kultur, Kulinarik & Erlebnisse', 'Культура, кухня и впечатления'), href: '/blog?topic=experiences' },
        { label: text('Vor der Reise', 'Перед поездкой'), href: '/blog?topic=planning' },
        { label: text('Die passende Reisezeit', 'Когда ехать'), href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: text('Gesundheitsreisen', 'Медицинский туризм'), href: '/services/medical-tourism',
      description: text('Optionen verstehen, Fragen vorbereiten und die Reise rund um Ihre Behandlung planen.', 'Разберитесь в вариантах, подготовьте вопросы и спланируйте поездку на лечение.'),
      overview: text('Ratgeber lesen', 'Открыть путеводители'),
      links: [
        { label: text('Klinik und Anbieter prüfen', 'Проверка клиники и специалиста'), href: '/blog?topic=health&focus=verification' },
        { label: text('Kosten & schriftliche Angebote', 'Расходы и письменные сметы'), href: '/blog?topic=health&focus=costs' },
        { label: text('Erholung & Reiseplanung', 'Восстановление и планирование'), href: '/blog?topic=health&focus=recovery' },
        { label: text('Patientenrechte & Datenschutz', 'Права пациента и конфиденциальность'), href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: text('Reiseziele', 'Направления'), href: '/all-turkiye-destinations',
      description: text('Finden Sie Ihre Türkei – vom Stadtaufenthalt bis zur ruhigen Küste.', 'Найдите свою Турцию: от городских прогулок до спокойного побережья.'),
      overview: text('Alle Reiseziele entdecken', 'Все направления'),
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: text('Kappadokien', 'Каппадокия'), href: '/destinations/cappadocia' },
        { label: text('Ephesos', 'Эфес'), href: '/destinations/ephesus' },
        { label: text('Antalya', 'Анталья'), href: '/destinations/antalya' },
        { label: text('Bodrum', 'Бодрум'), href: '/destinations/bodrum' },
        { label: text('Reiseziele vergleichen', 'Сравнить направления'), href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: text('Blog & Ratgeber', 'Блог'), href: blogHref,
      description: text('Praktische Antworten auf die Fragen vor Ihrer Reise.', 'Полезные ответы для решений, которые вы принимаете до поездки.'),
      overview: text('Alle Artikel ansehen', 'Все статьи блога'),
      links: [
        { label: copy[locale].search, href: `${blogHref}#guide-search` },
        { label: text('Gesundheitsreisen', 'Поездки на лечение'), href: '/blog?topic=health' },
        { label: text('Reiseziele & Routen', 'Направления и маршруты'), href: '/blog?topic=destinations' },
        { label: text('Unterkünfte & Erlebnisse', 'Проживание и впечатления'), href: '/blog?topic=experiences' },
        { label: text('Vor der Reise', 'Перед поездкой'), href: '/blog?topic=planning' },
        { label: text('Jahreszeiten & Veranstaltungen', 'Сезоны и события'), href: '/blog?topic=seasons' },
        { label: text('Geschäftsreisen & Leben in der Türkei', 'Бизнес и жизнь в Турции'), href: '/blog?topic=business' },
        { label: text('Hilfe im Notfall', 'Экстренная помощь'), href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: text('Über ITO', 'Об ITO'), href: translated('/about'),
      description: text('Lernen Sie ITO, unseren Ablauf und unsere redaktionellen Grundsätze kennen.', 'Узнайте об ITO, порядке работы и принципах наших публикаций.'),
      overview: text('ITO kennenlernen', 'Знакомство с ITO'),
      links: [
        { label: text('Ablauf & Servicegebühren', 'Как работает ITO и стоимость услуг'), href: '/how-we-work' },
        { label: text('Kriterien der Anbieterprüfung', 'Критерии проверки поставщиков'), href: '/standard' },
        { label: text('Redaktionelle Richtlinien', 'Редакционная политика'), href: '/editorial-policy' },
        { label: text('Unternehmensangaben', 'Информация о компании'), href: '/legal-notice' },
        { label: text('ITO kontaktieren', 'Связаться с ITO'), href: '/contact' },
      ],
    },
  ];
}

export default function SiteHeader({
  locale = 'en',
  overlay = false,
  planningLink,
}: {
  locale?: Locale;
  overlay?: boolean;
  planningLink?: { href: string; label: string };
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<GroupId | null>(null);
  const [openGroup, setOpenGroup] = useState<GroupId | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const desktopButtons = useRef<Partial<Record<GroupId, HTMLButtonElement | null>>>({});
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const focusAfterClose = useRef<HTMLElement | null>(null);
  const languageRef = useRef<HTMLDetailsElement>(null);
  const id = useId();
  const t = copy[locale];
  const contact = planningLink ?? { href: '/contact', label: t.contact };
  const home = locale === 'en' ? '/' : `/${locale}`;
  const whatsapp = whatsAppUrl();
  const groups = navigationGroups(locale);
  const guideSearch = `${locale === 'en' ? '' : `/${locale}`}/blog#guide-search`;
  const isEnglishLink = (href: string) => locale !== 'en' && !/^\/(de|ru)(\/|$)/.test(href);

  useEffect(() => {
    if (!overlay) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [overlay]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (languageRef.current && !languageRef.current.contains(target)) languageRef.current.open = false;
      if (headerRef.current && !headerRef.current.contains(target)) setOpenGroup(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const toggle = toggleRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    closeRef.current?.focus();
    const closeOnDesktop = () => {
      if (window.matchMedia('(min-width: 1280px)').matches) {
        setMobileOpen(false);
        setMobileGroup(null);
      }
    };
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      window.removeEventListener('resize', closeOnDesktop);
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      const target = focusAfterClose.current;
      focusAfterClose.current = null;
      if (target) {
        target.focus({ preventScroll: true });
        target.scrollIntoView({ block: 'start' });
      } else {
        toggle?.focus({ preventScroll: true });
      }
    };
  }, [mobileOpen]);

  const closeNavigation = () => {
    setOpenGroup(null);
    setMobileOpen(false);
    setMobileGroup(null);
    if (languageRef.current) languageRef.current.open = false;
  };

  const englishLabel = (href: string) => isEnglishLink(href) ? <span className={styles.english} lang="en">English</span> : null;
  const navigationLink = (link: NavigationLink, className: string) => (
    <Link className={className} href={link.href} prefetch={false} onNavigate={() => {
      if (mobileOpen && pathname === '/' && link.href === '/#first-visit') {
        focusAfterClose.current = document.getElementById('first-visit');
      }
      closeNavigation();
    }} aria-current={pathname === link.href ? 'page' : undefined}>
      <span className={styles.linkCopy}>
        <span>{link.label}</span>
        {link.description && <span className={styles.linkDescription}>{link.description}</span>}
      </span>
      {englishLabel(link.href)}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className={`ito-hdr ${styles.header} ${overlay ? styles.overlay : ''} ${!overlay || scrolled || openGroup ? styles.solid : ''}`}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && openGroup) {
          event.preventDefault();
          setOpenGroup(null);
          desktopButtons.current[openGroup]?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpenGroup(null);
      }}
    >
      <div className={styles.bar}>
        <Link className={styles.brand} href={home} aria-label="ITO. Itinerary of Türkiye" onClick={closeNavigation}>
          <span className={styles.brandMark} aria-hidden="true">ito.</span>
          <span className={styles.brandDescriptor} aria-hidden="true">Itinerary of<br />Türkiye</span>
        </Link>
        <nav className={styles.desktopNav} aria-label={t.navigation}>
          {groups.map((group) => (
            <div key={group.id} className={group.id === 'guides' ? styles.blogGroup : undefined}>
              {group.id === 'guides' && navigationLink({ label: group.label, href: group.href }, `${styles.navButton} ${styles.blogLink}`)}
              <button
                type="button"
                ref={(node) => { desktopButtons.current[group.id] = node; }}
                className={group.id === 'guides' ? `${styles.navButton} ${styles.blogDisclosure}` : styles.navButton}
                aria-label={group.id === 'guides' ? t.guideTopics : undefined}
                aria-expanded={openGroup === group.id} aria-controls={`${id}-desktop-${group.id}`}
                onClick={() => {
                  setOpenGroup(openGroup === group.id ? null : group.id);
                  if (languageRef.current) languageRef.current.open = false;
                }}
              >{group.id !== 'guides' && group.label}<span className={styles.expander} aria-hidden="true" /></button>
              <section id={`${id}-desktop-${group.id}`} className={styles.panel} hidden={openGroup !== group.id} aria-label={group.label}>
                <div className={`${styles.panelInner} ${group.feature ? styles.panelWithFeature : ''}`}>
                  <div className={styles.panelIntro}>
                    <h2>{group.label}</h2>
                    <p className={styles.description}>{group.description}</p>
                    {navigationLink({ label: group.overview, href: group.href }, styles.overview)}
                  </div>
                  <ul className={styles.panelLinks}>
                    {group.links.map((link) => <li key={link.href}>{navigationLink(link, styles.panelLink)}</li>)}
                  </ul>
                  {group.feature && (
                    <Link href={group.feature.href} prefetch={false} onClick={closeNavigation}
                      className={`${styles.feature} ${group.feature.image ? styles.featureWithImage : ''}`}>
                      {group.feature.image && openGroup === group.id && <Image src={group.feature.image} alt="" fill sizes="(min-width: 1500px) 290px, 235px" />}
                      <span className={styles.featureText}>
                        <strong>{group.feature.label}</strong>
                        {group.feature.description && <span>{group.feature.description}</span>}
                      </span>
                      <span className={styles.featureArrow} aria-hidden="true">↗</span>
                    </Link>
                  )}
                </div>
              </section>
            </div>
          ))}
        </nav>
        <div className={styles.actions}>
          <Link className={styles.desktopHelp} href="/urgent-help" prefetch={false} onClick={closeNavigation}>{t.help}{englishLabel('/urgent-help')}</Link>
          <Link className={styles.contact} href={contact.href} onClick={closeNavigation}>{contact.label}{englishLabel(contact.href)}</Link>
          <details className={styles.language} ref={languageRef} onToggle={(event) => {
            if (event.currentTarget.open) setOpenGroup(null);
          }} onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
            }
          }}>
            <summary>
              <Icon name="globe" size={17} />
              {locale.toUpperCase()}
              <span className={styles.visuallyHidden}>{t.language}: {languages.find((language) => language.locale === locale)?.label}</span>
            </summary>
            <div className={styles.languageOptions}>
              {languages.map((language) => <Link key={language.locale} href={languageHref(pathname, language.locale)} lang={language.locale} hrefLang={language.locale} aria-current={locale === language.locale ? 'true' : undefined} onClick={closeNavigation}>{language.label}</Link>)}
            </div>
          </details>
          <button type="button" ref={toggleRef} className={styles.toggle} onClick={() => {
            setOpenGroup(null);
            if (languageRef.current) languageRef.current.open = false;
            setMobileOpen(true);
          }} aria-label={t.open} aria-expanded={mobileOpen} aria-controls={`${id}-mobile`} aria-haspopup="dialog"><Icon name="menu" size={23} /></button>
        </div>
      </div>

      <dialog className={styles.mobile} id={`${id}-mobile`} ref={dialogRef} aria-labelledby={`${id}-mobile-title`} onCancel={closeNavigation}>
        <div className={styles.mobileTop}>
          <h2 id={`${id}-mobile-title`}>{t.menu}</h2>
          <button type="button" className={styles.close} ref={closeRef} onClick={closeNavigation} aria-label={t.close}><Icon name="close" size={23} /></button>
        </div>
        <div className={styles.mobileUtilities}>
          {navigationLink({ label: t.search, href: guideSearch }, styles.mobileSearch)}
          {navigationLink({ label: t.help, href: '/urgent-help' }, styles.mobileHelp)}
        </div>
        <nav aria-label={t.navigation}>
          {groups.map((group) => (
            <div className={group.id === 'guides' ? `${styles.mobileGroup} ${styles.mobileBlogGroup}` : styles.mobileGroup} key={group.id}>
              {group.id === 'guides' && navigationLink({ label: group.label, href: group.href }, `${styles.mobileGroupButton} ${styles.mobileBlogLink}`)}
              <button type="button" className={group.id === 'guides' ? `${styles.mobileGroupButton} ${styles.mobileBlogDisclosure}` : styles.mobileGroupButton}
                aria-label={group.id === 'guides' ? t.guideTopics : undefined} aria-expanded={mobileGroup === group.id}
                aria-controls={`${id}-mobile-${group.id}`} onClick={() => setMobileGroup(mobileGroup === group.id ? null : group.id)}>
                {group.id !== 'guides' && group.label}<span className={styles.expander} aria-hidden="true" />
              </button>
              <div id={`${id}-mobile-${group.id}`} className={styles.mobileGroupLinks} hidden={mobileGroup !== group.id}>
                <p>{group.description}</p>
                {navigationLink({ label: group.overview, href: group.href }, styles.mobileOverview)}
                <ul>{group.links.map((link) => <li key={link.href}>{navigationLink(link, styles.mobileLink)}</li>)}</ul>
                {group.feature && navigationLink(group.feature, styles.mobileFeature)}
              </div>
            </div>
          ))}
        </nav>
        <Link className={styles.mobileContact} href={contact.href} onNavigate={() => {
          if (pathname === '/' && planningLink?.href.startsWith('#')) {
            focusAfterClose.current = document.getElementById(planningLink.href.slice(1));
          }
          closeNavigation();
        }}>{contact.label}{englishLabel(contact.href)}</Link>
        <div className={styles.mobileLanguages} aria-label={t.language}>
          {languages.map((language) => <Link key={language.locale} href={languageHref(pathname, language.locale)} lang={language.locale} hrefLang={language.locale} aria-current={locale === language.locale ? 'true' : undefined} onClick={closeNavigation}>{language.label}</Link>)}
        </div>
        {whatsapp.startsWith('https:') && <a className={styles.whatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={closeNavigation}><Icon name="whatsapp" size={19} />WhatsApp</a>}
      </dialog>
    </header>
  );
}
