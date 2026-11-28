'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { whatsAppUrl } from '@/lib/config';
import Icon from './Icon';
import styles from './SiteHeader.module.css';

type Locale = 'en' | 'de' | 'ru';
type GroupId = 'private' | 'health' | 'destinations' | 'guides' | 'about';
type NavigationLink = { label: string; href: string };
type NavigationGroup = NavigationLink & {
  id: GroupId;
  description: string;
  overview: string;
  links: NavigationLink[];
};

const copy = {
  en: { contact: 'Plan your visit', language: 'Language', navigation: 'Main navigation', open: 'Open menu', close: 'Close menu', menu: 'Your way to Türkiye', browse: 'Find your starting point', mobileIntro: 'Private journeys. Health travel. A clearer way to plan.' },
  de: { contact: 'Aufenthalt planen', language: 'Sprache', navigation: 'Hauptnavigation', open: 'Menü öffnen', close: 'Menü schließen', menu: 'Ihr Weg in die Türkei', browse: 'Finden Sie Ihren Einstieg', mobileIntro: 'Private Reisen. Gesundheitsreisen. Klarer planen.' },
  ru: { contact: 'Спланировать визит', language: 'Язык', navigation: 'Основная навигация', open: 'Открыть меню', close: 'Закрыть меню', menu: 'Ваш путь в Турцию', browse: 'С чего начать', mobileIntro: 'Частные поездки. Медицинский туризм. Понятный план.' },
};

const languages: { locale: Locale; label: string; short: string }[] = [
  { locale: 'en', label: 'English', short: 'EN' },
  { locale: 'de', label: 'Deutsch', short: 'DE' },
  { locale: 'ru', label: 'Русский', short: 'RU' },
];

// Keep a subpage only when the corresponding translation exists.
const translatedPages: Record<string, Locale[]> = {
  '/': ['en', 'de', 'ru'],
  '/about': ['en', 'de', 'ru'],
  '/services': ['en', 'de', 'ru'],
  '/future-services': ['en', 'de', 'ru'],
  '/blog': ['en', 'de'],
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
  const text = (en: string, de: string, ru: string) => ({ en, de, ru })[locale];
  const translated = (path: string) => locale !== 'en' && translatedPages[path]?.includes(locale) ? `/${locale}${path}` : path;
  return [
    {
      id: 'private', label: text('Private journeys', 'Private Reisen', 'Частные поездки'), href: '/services/tourism',
      description: text('A journey shaped around your interests, your time and your pace.', 'Eine Reise nach Ihren Interessen, Ihrer Zeit und Ihrem Tempo.', 'Поездка с учётом ваших интересов, времени и ритма.'),
      overview: text('Explore private journeys', 'Private Reisen entdecken', 'О частных поездках'),
      links: [
        { label: text('Places to explore', 'Reiseziele entdecken', 'Куда поехать'), href: '/all-turkiye-destinations' },
        { label: text('Culture, food & experiences', 'Kultur, Kulinarik & Erlebnisse', 'Культура, кухня и впечатления'), href: '/blog?topic=experiences' },
        { label: text('Before you travel', 'Vor der Reise', 'Перед поездкой'), href: '/blog?topic=planning' },
        { label: text('When to visit', 'Die passende Reisezeit', 'Когда ехать'), href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: text('Health journeys', 'Gesundheitsreisen', 'Поездки для здоровья'), href: '/services/medical-tourism',
      description: text('Understand your options, prepare your questions and plan the travel around your care.', 'Optionen verstehen, Fragen vorbereiten und die Reise rund um Ihre Behandlung planen.', 'Разберитесь в вариантах, подготовьте вопросы и спланируйте поездку на лечение.'),
      overview: text('How health travel works', 'So funktionieren Gesundheitsreisen', 'Как устроена поездка на лечение'),
      links: [
        { label: text('Check a clinic & provider', 'Klinik und Anbieter prüfen', 'Проверка клиники и специалиста'), href: '/blog?topic=health&focus=verification' },
        { label: text('Costs & written quotes', 'Kosten & schriftliche Angebote', 'Расходы и письменные сметы'), href: '/blog?topic=health&focus=costs' },
        { label: text('Recovery & travel planning', 'Erholung & Reiseplanung', 'Восстановление и планирование'), href: '/blog?topic=health&focus=recovery' },
        { label: text('Patient rights & privacy', 'Patientenrechte & Datenschutz', 'Права пациента и конфиденциальность'), href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: text('Destinations', 'Reiseziele', 'Направления'), href: '/all-turkiye-destinations',
      description: text('Find the Türkiye that fits you, from a city stay to a quieter coast.', 'Finden Sie Ihre Türkei – vom Stadtaufenthalt bis zur ruhigen Küste.', 'Найдите свою Турцию: от городских прогулок до спокойного побережья.'),
      overview: text('Explore all destinations', 'Alle Reiseziele entdecken', 'Все направления'),
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: text('Cappadocia', 'Kappadokien', 'Каппадокия'), href: '/destinations/cappadocia' },
        { label: text('Ephesus', 'Ephesos', 'Эфес'), href: '/destinations/ephesus' },
        { label: text('Antalya', 'Antalya', 'Анталья'), href: '/destinations/antalya' },
        { label: text('Bodrum', 'Bodrum', 'Бодрум'), href: '/destinations/bodrum' },
      ],
    },
    {
      id: 'guides', label: text('Guides', 'Ratgeber', 'Гид'), href: translated('/blog'),
      description: text('Useful answers for the decisions that come before the journey.', 'Praktische Antworten auf die Fragen vor Ihrer Reise.', 'Полезные ответы для решений, которые вы принимаете до поездки.'),
      overview: text('Search all guides', 'Alle Ratgeber durchsuchen', 'Найти нужный материал'),
      links: [
        { label: text('Health journeys', 'Gesundheitsreisen', 'Поездки на лечение'), href: '/blog?topic=health' },
        { label: text('Destinations & itineraries', 'Reiseziele & Routen', 'Направления и маршруты'), href: '/blog?topic=destinations' },
        { label: text('Stays & experiences', 'Unterkünfte & Erlebnisse', 'Проживание и впечатления'), href: '/blog?topic=experiences' },
        { label: text('Before you travel', 'Vor der Reise', 'Перед поездкой'), href: '/blog?topic=planning' },
        { label: text('Seasons & events', 'Jahreszeiten & Veranstaltungen', 'Сезоны и события'), href: '/blog?topic=seasons' },
        { label: text('Business & living', 'Geschäftsreisen & Leben in der Türkei', 'Бизнес и жизнь в Турции'), href: '/blog?topic=business' },
      ],
    },
    {
      id: 'about', label: text('About ITO', 'Über ITO', 'Об ITO'), href: translated('/about'),
      description: text('Get to know ITO, how our service works and the standards behind our content.', 'Lernen Sie ITO, unseren Ablauf und unsere redaktionellen Grundsätze kennen.', 'Узнайте об ITO, порядке работы и принципах наших публикаций.'),
      overview: text('Meet ITO', 'ITO kennenlernen', 'Знакомство с ITO'),
      links: [
        { label: text('How ITO works & service fees', 'Ablauf & Servicegebühren', 'Как работает ITO и стоимость услуг'), href: '/how-we-work' },
        { label: text('Provider review criteria', 'Kriterien der Anbieterprüfung', 'Критерии проверки поставщиков'), href: '/standard' },
        { label: text('Editorial policy', 'Redaktionelle Richtlinien', 'Редакционная политика'), href: '/editorial-policy' },
        { label: text('Company details', 'Unternehmensangaben', 'Информация о компании'), href: '/legal-notice' },
        { label: text('Contact ITO', 'ITO kontaktieren', 'Связаться с ITO'), href: '/contact' },
      ],
    },
  ];
}

export default function SiteHeader({ locale = 'en', overlay = false }: { locale?: Locale; overlay?: boolean }) {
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
  const languageRef = useRef<HTMLDetailsElement>(null);
  const id = useId();
  const t = copy[locale];
  const home = locale === 'en' ? '/' : `/${locale}`;
  const whatsapp = whatsAppUrl();
  const groups = navigationGroups(locale);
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
      if (window.matchMedia('(min-width: 1280px)').matches) setMobileOpen(false);
    };
    window.addEventListener('resize', closeOnDesktop);
    return () => {
      window.removeEventListener('resize', closeOnDesktop);
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
      toggle?.focus({ preventScroll: true });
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
    <Link className={className} href={link.href} onClick={closeNavigation} aria-current={pathname === link.href ? 'page' : undefined}>
      <span>{link.label}</span>{englishLabel(link.href)}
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
        <Link className={styles.brand} href={home} aria-label="Itinerary of Türkiye" onClick={closeNavigation}>
          <span className={styles.brandMark} aria-hidden="true">ito.</span>
          <span className={styles.brandDescriptor} aria-hidden="true">Itinerary of<br />Türkiye</span>
        </Link>
        <nav className={styles.desktopNav} aria-label={t.navigation}>
          {groups.map((group) => (
            <button
              key={group.id} type="button"
              ref={(node) => { desktopButtons.current[group.id] = node; }}
              className={styles.navButton} aria-expanded={openGroup === group.id} aria-controls={`${id}-desktop-${group.id}`}
              onClick={() => {
                setOpenGroup(openGroup === group.id ? null : group.id);
                if (languageRef.current) languageRef.current.open = false;
              }}
            >{group.label}<span className={styles.expander} aria-hidden="true" /></button>
          ))}
        </nav>
        <div className={styles.actions}>
          <Link className={styles.contact} href="/contact" onClick={closeNavigation}>{t.contact}{englishLabel('/contact')}</Link>
          <details className={styles.language} ref={languageRef} onToggle={(event) => {
            if (event.currentTarget.open) setOpenGroup(null);
          }} onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault();
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary')?.focus();
            }
          }}>
            <summary aria-label={`${t.language}: ${languages.find((language) => language.locale === locale)?.label}`}><Icon name="globe" size={17} />{locale.toUpperCase()}</summary>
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

      <div className={styles.desktopPanels}>
        {groups.map((group) => (
          <section key={group.id} id={`${id}-desktop-${group.id}`} className={styles.panel} hidden={openGroup !== group.id} aria-label={group.label}>
            <div className={styles.panelInner}>
              <div className={styles.panelIntro}>
                <p className={styles.eyebrow}>{t.browse}</p><h2>{group.label}</h2>
                <p className={styles.description}>{group.description}</p>
                {navigationLink({ label: group.overview, href: group.href }, styles.overview)}
              </div>
              <ul className={styles.panelLinks}>{group.links.map((link) => <li key={link.href}>{navigationLink(link, styles.panelLink)}</li>)}</ul>
            </div>
          </section>
        ))}
      </div>

      <dialog className={styles.mobile} id={`${id}-mobile`} ref={dialogRef} aria-labelledby={`${id}-mobile-title`} onCancel={closeNavigation}>
        <div className={styles.mobileTop}>
          <h2 id={`${id}-mobile-title`}>{t.menu}</h2>
          <button type="button" className={styles.close} ref={closeRef} onClick={closeNavigation} aria-label={t.close}><Icon name="close" size={23} /></button>
        </div>
        <p className={styles.mobileIntro}>{t.mobileIntro}</p>
        <nav aria-label={t.navigation}>
          {groups.map((group) => (
            <div className={styles.mobileGroup} key={group.id}>
              <button type="button" className={styles.mobileGroupButton} aria-expanded={mobileGroup === group.id} aria-controls={`${id}-mobile-${group.id}`} onClick={() => setMobileGroup(mobileGroup === group.id ? null : group.id)}>
                {group.label}<span className={styles.expander} aria-hidden="true" />
              </button>
              <div id={`${id}-mobile-${group.id}`} className={styles.mobileGroupLinks} hidden={mobileGroup !== group.id}>
                <p>{group.description}</p>
                {navigationLink({ label: group.overview, href: group.href }, styles.mobileOverview)}
                <ul>{group.links.map((link) => <li key={link.href}>{navigationLink(link, styles.mobileLink)}</li>)}</ul>
              </div>
            </div>
          ))}
        </nav>
        <Link className={styles.mobileContact} href="/contact" onClick={closeNavigation}>{t.contact}{englishLabel('/contact')}</Link>
        <div className={styles.mobileLanguages} aria-label={t.language}>
          {languages.map((language) => <Link key={language.locale} href={languageHref(pathname, language.locale)} lang={language.locale} hrefLang={language.locale} aria-current={locale === language.locale ? 'true' : undefined} onClick={closeNavigation}>{language.label}</Link>)}
        </div>
        {whatsapp.startsWith('https:') && <a className={styles.whatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={closeNavigation}><Icon name="whatsapp" size={19} />WhatsApp</a>}
      </dialog>
    </header>
  );
}
