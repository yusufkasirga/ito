'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';
import { whatsAppUrl } from '@/lib/config';
import { DEFAULT_LOCALE, coreLocales, liveLocales, localePrefix } from '@/lib/i18n/locales.mjs';
import { LANGUAGE_GROUPS } from '@/lib/seo/routes.mjs';
import { header as englishHeader } from '@/lib/i18n/messages/en';
import type { GroupId, HeaderMessages, NavigationLink } from '@/lib/i18n/messages/types';
import Icon from './Icon';
import styles from './SiteHeader.module.css';

type Locale = string;

// Languages with their own home page and menu, in the order of the language menu.
const languages = coreLocales().map((language) => ({ locale: language.code, label: language.name, tag: language.tag }));
const prefixed = liveLocales().map((language) => language.code).filter((code) => code !== DEFAULT_LOCALE);

// Guide indexes are not fixed pages, so they are not in LANGUAGE_GROUPS.
const guideIndexes = ['en', 'de', 'ru', 'es', 'zh-cn', 'ko'];

/** The language a path is written in: a core language, or null for a language that only has guides. */
function pathLocale(pathname: string): Locale | null {
  const code = prefixed.find((prefix) => pathname === `/${prefix}` || pathname.startsWith(`/${prefix}/`));
  if (!code) return DEFAULT_LOCALE;
  return languages.some((language) => language.locale === code) ? code : null;
}

/** The same page in another language when it exists (lib/seo/routes.mjs), otherwise that language's home page. */
function languageHref(pathname: string, target: Locale) {
  const currentLocale = pathLocale(pathname);
  if (target === currentLocale) return pathname;
  const group = (LANGUAGE_GROUPS as readonly Record<string, string>[]).find((pages) => Object.values(pages).includes(pathname));
  if (group?.[target]) return group[target];
  const page = currentLocale && currentLocale !== DEFAULT_LOCALE ? pathname.slice(currentLocale.length + 1) : pathname;
  if (page === '/blog' && guideIndexes.includes(target)) return `${localePrefix(target)}/blog`;
  if (page === '/links' && target === 'de') return '/de/links';
  if (pathname === '/de/links' && target === 'en') return '/links';
  return localePrefix(target) || '/';
}

export default function SiteHeaderClient({
  locale = 'en',
  messages = englishHeader,
  overlay = false,
  planningLink,
}: {
  locale?: Locale;
  /** Menu text of the language; the server passes it for every language but English. */
  messages?: HeaderMessages;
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
  const t = messages;
  const contact = planningLink ?? { href: t.contactHref ?? '/contact', label: t.contact };
  const home = localePrefix(locale) || '/';
  const whatsapp = whatsAppUrl();
  const groups = t.groups;
  const guideSearch = t.searchHref ?? `${localePrefix(locale)}/blog#guide-search`;
  const isEnglishLink = (href: string) => locale !== DEFAULT_LOCALE && href !== home && !href.startsWith(`${home}/`) && !href.startsWith(`${home}#`);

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
          <span className={styles.brandMark} dir="ltr" aria-hidden="true">ito.</span>
          <span className={styles.brandDescriptor} lang="en" aria-hidden="true">Itinerary of<br />Türkiye</span>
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
