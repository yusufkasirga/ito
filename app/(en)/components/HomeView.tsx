import Image from 'next/image';
import Link from 'next/link';
import SiteFooter from '@/app/(en)/components/SiteFooter';
import AdvisorForm from '@/app/(en)/preview/AdvisorForm';
import Checks from '@/app/(en)/preview/Checks';
import FitQuiz from '@/app/(en)/preview/FitQuiz';
import HeroLooks from '@/app/(en)/preview/HeroLooks';
import HeroLoop from '@/app/(en)/preview/HeroLoop';
import Levels from '@/app/(en)/preview/Levels';
import ListDuel from '@/app/(en)/preview/ListDuel';
import OfferScan from '@/app/(en)/preview/OfferScan';
import Shell from '@/app/(en)/preview/Shell';
import { getDuelGroups, type DuelLabels } from '@/app/(en)/preview/duelGroups';
import styles from '@/app/(en)/preview/Preview.module.css';
import { GUIDE_TOPICS, guideListingHref } from '@/lib/guide-topics';
import { homeTaskGroups } from '@/lib/home-task-links';
import { getHomeText } from '@/lib/i18n/home';
import { getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import { getListEntries, getScan, listCategories } from '@/lib/ito-list';

// Pictures and links are the same in every language; the words come from lib/i18n/home/<code>.ts.
const cities = [
  { href: '/destinations/istanbul', image: '/images/dest/istanbul.jpg' },
  { href: '/destinations/cappadocia', image: '/images/dest/cappadocia.jpg' },
  { href: '/destinations/antalya', image: '/images/dest/antalya.jpg' },
  { href: '/destinations/bodrum', image: '/images/dest/bodrum.jpg' },
  { href: '/destinations/izmir', image: '/images/dest/izmir.jpg' },
  { href: '/destinations/kas', image: '/images/dest/kas.jpg' },
];

const essentials = [
  { label: 'Check a clinic or provider', href: '/blog/verify-clinic-in-turkey' },
  { label: 'Read an itemised treatment quote', href: '/services/reading-medical-quote-turkey' },
  { label: 'Plan follow-up before you travel', href: '/blog/medical-aftercare-abroad-turkey' },
  { label: 'Istanbul transport', href: '/blog/istanbul-public-transport-guide' },
  { label: 'Trip costs', href: '/blog/turkey-trip-cost-2026' },
  { label: 'Where to stay', href: '/blog/where-to-stay-in-istanbul' },
  { label: 'SIM and internet', href: '/blog/turkiye-mobile-data-sim-esim-visitors' },
  { label: 'Urgent help', href: '/urgent-help' },
];

const pathImages = ['/images/home/aesthetic-clinic.jpg', '/images/dest/cappadocia.jpg', '/images/dest/datca.jpg'];
const weekImages = ['/images/home/kadikoy-ferry-pier.webp', '/images/istanbul/balat-houses.jpg', '/images/home/hair-restoration.jpg', '/images/istanbul/ortakoy-mosque.jpg', '/images/istanbul/bosphorus-ferry.jpg', '/images/home/grand-bazaar-lamps.jpg', '/images/istanbul/maidens-tower.jpg'];

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ''));

/**
 * The home page, in English or in any language that has a file in lib/i18n/home.
 * The ITO List data under the comparison is recorded in English; a page in
 * another language translates the questions and labels and says that the notes are English.
 */
export default function HomeView({ locale = 'en' }: { locale?: string }) {
  const t = getHomeText(locale);
  if (!t) throw new Error(`No home page text for "${locale}" in lib/i18n/home`);
  const translated = locale !== 'en';
  const tag = getLocale(locale)?.tag ?? locale;
  const base = translated ? `/${locale}` : '';
  const messages = translated ? getMessages(locale) : undefined;
  const old = messages?.home;
  const list = messages?.itoList;
  const en = translated && t.english ? <small className={styles.enTag} lang="en">{t.english}</small> : null;
  const date = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString(translated ? tag : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const check = (category: string, id: string) => t.method.checks[`${category}:${id}`] ?? t.method.checks[`hair:${id}`];
  const categoryLabel = (id: string) => (list?.categories as Record<string, { label: string }> | undefined)?.[id]?.label;
  const labels: DuelLabels | undefined = translated
    ? { category: categoryLabel, tier: { list: list?.tiers.list.label ?? '', reviewed: list?.tiers.reviewed.label ?? '' }, status: t.selection.status, check, date }
    : undefined;

  const all = getListEntries();
  const scan = getScan();
  const sum = (key: 'examined' | 'onList' | 'reviewed' | 'pending') => scan.categories.reduce((total, item) => total + item[key], 0);
  const outReasons = scan.categories.flatMap((item) => item.eliminated);
  const totals = { examined: sum('examined'), onList: sum('onList'), reviewed: sum('reviewed'), pending: sum('pending'), out: outReasons.reduce((total, item) => total + item.count, 0) };
  const counts = { ...totals, date: date(scan.updatedISO) };
  const byCategory = listCategories.map((category) => ({ category, entries: all.filter((entry) => entry.category === category.id) }));
  const duelGroups = getDuelGroups(labels);
  const checkGroups = byCategory.filter((item) => item.entries.length > 0).map(({ category, entries }) => ({
    id: category.id,
    label: (translated && categoryLabel(category.id)) || category.label,
    total: entries.length,
    rows: entries[0].checks.map((item) => {
      const statuses = entries.map((entry) => entry.checks.find((other) => other.id === item.id)?.status);
      const words = (translated && check(category.id, item.id)) || item;
      return { id: item.id, label: words.label, question: words.question, verified: statuses.filter((status) => status === 'verified').length, stated: statuses.filter((status) => status === 'stated').length };
    }),
  }));
  const proof = [
    { count: 0, suffix: '', ...t.about.proof.paid },
    { count: totals.examined, suffix: '', label: t.about.proof.examined.label, text: fill(t.about.proof.examined.text, totals) },
    { count: 560, suffix: '+', ...t.about.proof.guides },
    { count: 1, ...t.about.proof.reply },
  ];
  const pathLinks = [
    { href: '#selection', image: pathImages[0] },
    { href: translated ? `/${locale}/services` : '/services/tourism', image: pathImages[1] },
    { href: '#advisor', image: pathImages[2] },
  ];
  const form = translated ? { locale, text: { form: t.form, levels: t.service.levels.map((item) => item.name), arrow: t.arrow } } : {};

  return (
    <Shell live dock locale={locale} lang={translated ? tag : undefined} dockText={t.dock} footer={translated ? <SiteFooter locale={locale} /> : undefined}>
      <HeroLooks t={t.hero} arrow={t.arrow} english={t.english} />

      <section className={styles.paths} aria-labelledby="ask-title">
        <div className={styles.wrap}>
          <h2 className={styles.pathsTitle} id="ask-title" data-reveal>{t.paths.title[0]} <em>{t.paths.title[1]}</em></h2>
          <div className={styles.pathsRow}>
            {t.paths.items.map((path, index) => (
              <Link key={path.title} className={styles.path} href={pathLinks[index].href} data-reveal style={{ '--d': `${index * 90}ms` } as React.CSSProperties}>
                <Image src={pathLinks[index].image} alt="" fill sizes="(max-width: 980px) 100vw, 60vw" quality={85} />
                <span className={styles.pathNo}>0{index + 1}</span>
                <span className={styles.pathText}>
                  <strong>{path.title}</strong>
                  <span>{path.text}</span>
                  <span className={styles.pathNext}>{path.next.map((item, at) => <i key={item}><b>{at + 1}</b>{item}</i>)}</span>
                  <em>{path.cta}<span aria-hidden="true"> {t.arrow}</span></em>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.scanSection} id="why" aria-labelledby="why-title">
        <header className={`${styles.wrap} ${styles.scanHead}`} data-reveal>
          <p className={styles.label}>{t.why.label}</p>
          <h2 id="why-title">{t.why.title[0]} <em>{t.why.title[1]}</em></h2>
        </header>
        <OfferScan t={t.why} arrow={t.arrow} />
      </section>

      <section className={styles.quote} id="quote" aria-labelledby="quote-title">
        <div className={`${styles.wrap} ${styles.quoteGrid}`}>
          <div data-reveal>
            <p className={styles.label}>{t.quote.label}</p>
            <h2 id="quote-title">{t.quote.title[0]} <em>{t.quote.title[1]}</em></h2>
            <p className={styles.quoteLede}>{t.quote.lede}</p>
            <ol className={styles.quoteGets}>
              {t.quote.gets.map((item) => <li key={item.title}><b>{item.title}</b><span>{item.text}</span></li>)}
            </ol>
            <p className={styles.quoteSafe}>{t.quote.safe}</p>
            {!translated && <Link className={styles.quoteExample} href="/clinic-quote-check">See a whole example reading <span aria-hidden="true">{t.arrow}</span></Link>}
          </div>
          <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}>
            <AdvisorForm compact listen={false} page={`${base}/#quote`} context="Quote review request" title={t.quote.form.title} sub={t.quote.form.sub} noteLabel={t.quote.form.note} noteRows={6} noteMax={3500} submitLabel={t.quote.form.submit} {...form} />
          </div>
        </div>
      </section>

      <section className={styles.one} id="about" aria-labelledby="about-title">
        <HeroLoop name="golden-horn" className={styles.oneFilm} />
        <div className={styles.oneShade} />
        <div className={`${styles.wrap} ${styles.oneInner}`}>
          <p className={styles.label} data-reveal>{t.about.label}</p>
          <h2 id="about-title" data-reveal>{t.about.title[0]} <em>{t.about.title[1]}</em></h2>
          <p className={styles.oneLede} data-reveal>{t.about.lede}</p>

          <div className={styles.flow} data-reveal role="img" aria-label={t.about.flowAria}>
            <p className={styles.flowBridge}><span>{t.about.bridge}</span></p>
            <div className={styles.flowNode}><b>{t.about.you}</b><span>{t.about.youSub}</span></div>
            <div className={`${styles.flowLink} ${styles.flowYes}`}><span>{t.about.fee}</span><i /></div>
            <div className={`${styles.flowNode} ${styles.flowUs}`}><b dir="ltr">ITO</b><span>{t.about.us}</span></div>
            <div className={`${styles.flowLink} ${styles.flowNo}`}><span>{t.about.no}</span><i /></div>
            <div className={styles.flowNode}><b>{t.about.them}</b><span>{t.about.themSub}</span></div>
          </div>
          <p className={styles.oneNote} data-reveal>{t.about.note}</p>
          <p className={styles.oneCheck} data-reveal>{t.about.check}</p>
          <dl className={`${styles.proof} ${styles.oneProof}`} id="proof">
            {proof.map((item, index) => (
              <div key={item.label} data-reveal style={{ '--d': `${index * 90}ms` } as React.CSSProperties}>
                <dt><span data-count={item.count} data-suffix={item.suffix}>{item.count}{item.suffix}</span></dt>
                <dd><b>{item.label}</b>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.checksSection} id="method" aria-labelledby="method-title">
        <Checks groups={checkGroups} t={t.method} />
        <div className={styles.out} id="left-out">
          <div className={`${styles.wrap} ${styles.outGrid}`}>
            <header data-reveal>
              <p className={styles.label}>{t.out.label}</p>
              <h3>{t.out.title[0]} <em>{t.out.title[1]}</em></h3>
              <p>{t.out.text}</p>
              <p className={styles.outCount}><b>{fill(t.out.countStrong, counts)}</b> {fill(t.out.count, counts)}</p>
              {outReasons.length && t.out.real ? <p className={styles.outReal}>{fill(t.out.real, { reasons: outReasons.map((item) => `${item.reason} (${item.count})`).join('; ') })}</p> : null}
            </header>
            <ol className={styles.outList}>
              {t.out.reasons.map((item, index) => (
                <li key={item.reason} data-reveal style={{ '--d': `${index * 60}ms` } as React.CSSProperties}>
                  <strong>{item.reason}</strong>
                  <span>{item.note}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={styles.duelSection} id="selection" aria-labelledby="selection-title">
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>{t.selection.label}</p>
              <h2 id="selection-title">{t.selection.title[0]} <em>{t.selection.title[1]}</em></h2>
            </div>
            <p>{t.selection.lede}</p>
          </header>
          <div data-reveal><ListDuel groups={duelGroups} brief t={t.selection} arrow={t.arrow} english={t.english} /></div>
        </div>
      </section>

      <section className={styles.call} id="call" aria-labelledby="call-title">
        <div className={styles.wrap}>
          <header className={styles.callHead} data-reveal>
            <p className={styles.label}>{t.call.label}</p>
            <h2 id="call-title">{t.call.title[0]} <em>{t.call.title[1]}</em></h2>
            <p>{t.call.lede}</p>
            <div className={styles.callActions}>
              <a className={`${styles.button} ${styles.buttonLight}`} href="#call-form">{t.call.request}<span aria-hidden="true">{t.arrow}</span></a>
              <a className={`${styles.button} ${styles.buttonGhost}`} href="#steps">{t.call.after}</a>
            </div>
          </header>

          <div className={styles.callFan} aria-hidden="true" data-reveal>
            <div className={styles.callCard}>
              <span>01</span>
              <b>{t.call.cards[0].title}</b>
              <i>{t.call.cards[0].text}</i>
            </div>
            <div className={`${styles.callCard} ${styles.callScreen}`}>
              <HeroLoop name="call" />
              <span className={styles.callLive}><i />{t.call.live}</span>
              <span className={styles.callPip}><b dir="ltr">ITO</b>{t.call.pip}</span>
            </div>
            <div className={styles.callCard}>
              <span>03</span>
              <b>{t.call.cards[1].title}</b>
              <i>{t.call.cards[1].text}</i>
            </div>
          </div>

          <ul className={styles.callPoints}>
            <li>{t.call.cards[0].title}</li>
            <li>{t.call.cards[1].text}</li>
            <li>{t.call.cards[1].title}</li>
          </ul>

          <div className={styles.callForm} id="call-form" data-reveal>
            <AdvisorForm compact listen={false} page={`${base}/#call`} context="15-minute video call request" title={t.call.form.title} sub={t.call.form.sub} noteLabel={t.call.form.note} noteRows={3} submitLabel={t.call.form.submit} {...form} />
          </div>
        </div>
      </section>

      <section className={styles.deckScene} id="steps" aria-labelledby="steps-title" data-scene>
        <div className={styles.deckPin}>
          <div className={`${styles.wrap} ${styles.deckGrid}`}>
            <header>
              <p className={styles.label}>{t.steps.label}</p>
              <h2 id="steps-title">{t.steps.title[0]} <em>{t.steps.title[1]}</em></h2>
              <p>{t.steps.lede}</p>
              <div className={styles.deckRail} aria-hidden="true">{t.steps.items.map((step, index) => <i key={step.title} style={{ '--i': index } as React.CSSProperties} />)}</div>
            </header>
            <ol className={styles.deck}>
              {t.steps.items.map((step, index) => (
                <li key={step.title} style={{ '--i': index } as React.CSSProperties}>
                  <span className={styles.deckNo}>{index + 1}</span>
                  <small>{step.cost}</small>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <p className={styles.deckGet}>{step.get}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="service" aria-labelledby="service-title" style={{ paddingBottom: 0 }}>
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>{t.service.label}</p>
              <h2 id="service-title">{t.service.title[0]} <em>{t.service.title[1]}</em></h2>
            </div>
            <p>{t.service.lede}</p>
          </header>
          <div data-reveal><Levels t={t.service} arrow={t.arrow} /></div>
        </div>
        <div className={styles.fitGap} />
        <div className={styles.fit} id="fit">
          <Image src="/images/istanbul/golden-horn-rooftops.jpg" alt="" fill sizes="100vw" />
          <div className={`${styles.wrap} ${styles.fitGrid}`}>
            <div data-reveal>
              <p className={styles.label}>{t.fit.label}</p>
              <h3>{t.fit.title[0]} <em>{t.fit.title[1]}</em></h3>
              <p>{t.fit.lede}</p>
            </div>
            <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}><FitQuiz text={{ fit: t.fit, levels: t.service.levels }} arrow={t.arrow} /></div>
          </div>
        </div>
      </section>

      <section className={styles.week} id="week" aria-labelledby="week-title">
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>{t.week.label}</p>
              <h2 id="week-title">{t.week.title[0]} <em>{t.week.title[1]}</em></h2>
            </div>
            <p><span className={styles.sampleFlag}>{t.week.flag}</span> {t.week.lede}</p>
          </header>
        </div>
        <ol className={styles.weekRail}>
          {t.week.days.map((item, index) => (
            <li key={item.day}>
              <figure><Image src={weekImages[index]} alt="" fill sizes="(max-width: 640px) 72vw, 340px" /></figure>
              <p className={styles.weekDay}>{item.day}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <div className={`${styles.wrap} ${styles.weekFrom}`} id="abroad">
          <h3 data-reveal>{t.abroad.title[0]} <em>{t.abroad.title[1]}</em></h3>
          {t.abroad.origins.length ? <div className={styles.originsPanel} data-reveal>
            <Image src="/images/home/kadikoy-ferry-pier.webp" alt="" fill sizes="(max-width: 1240px) 100vw, 1240px" />
            <ul className={styles.origins} data-n={t.abroad.origins.length}>
              {t.abroad.origins.map((origin) => (
                <li key={origin.city}>
                  <p>{origin.city} <span aria-hidden="true">{t.arrow}</span> {t.abroad.to}</p>
                  <strong>{/^\d+$/.test(origin.hours) ? <span data-count={origin.hours}>{origin.hours}</span> : <span>{origin.hours}</span>}<small> {t.abroad.unit}</small></strong>
                  <span>{origin.note}</span>
                </li>
              ))}
            </ul>
          </div> : null}
          <ul className={styles.assure}>
            {t.abroad.assurances.map((item, index) => (
              <li key={item.title} data-reveal style={{ '--d': `${index * 70}ms` } as React.CSSProperties}><b>{item.title}</b><span>{item.text}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionSand}`} id="cities" aria-labelledby="cities-title">
        <div className={styles.wrap}>
          <header className={styles.head} data-reveal>
            <div>
              <p className={styles.label}>{t.cities.label}</p>
              <h2 id="cities-title">{t.cities.title[0]} <em>{t.cities.title[1]}</em></h2>
            </div>
            <p>{t.cities.lede}</p>
          </header>
        </div>
        <div className={styles.rail} data-drift>
          {t.cities.items.map((city, index) => (
            <Link key={city.name} className={styles.city} href={cities[index].href} prefetch={false} hrefLang={translated ? 'en' : undefined}>
              <Image src={cities[index].image} alt="" fill sizes="(max-width: 640px) 78vw, 380px" />
              <span className={styles.cityNo}>0{index + 1}</span>
              <span className={styles.cityText}><strong>{city.name}</strong><span>{city.line}</span>{en}</span>
            </Link>
          ))}
        </div>
        <div className={styles.wrap}>
          <p className={styles.railHint}>{t.cities.hint}</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.guides}`} id="travel-answers" aria-labelledby="guides-title">
        <div className={styles.wrap}>
          <header className={styles.head} id="first-visit" data-reveal>
            <div>
              <p className={styles.label}>{t.guides.label}</p>
              <h2 id="guides-title">{t.guides.title[0]} <em>{t.guides.title[1]}</em></h2>
            </div>
            {!translated ? (
              <form className={styles.guideSearch} method="get" action="/blog" role="search" aria-label={t.guides.searchAria}>
                <label htmlFor="home-guide-search">{t.guides.searchLabel}</label>
                <div>
                  <input id="home-guide-search" name="q" type="search" placeholder={t.guides.placeholder} maxLength={160} />
                  <button className={styles.button} type="submit">{t.guides.search}</button>
                </div>
              </form>
            ) : old?.searchLabel ? (
              <form className={styles.guideSearch} method="get" action={`/${locale}/blog`} role="search" aria-label={old.searchLabel}>
                <label htmlFor="home-guide-search">{old.searchLabel}</label>
                <div>
                  <input id="home-guide-search" name="q" type="search" placeholder={old.searchPlaceholder} maxLength={160} />
                  <button className={styles.button} type="submit">{old.searchButton}</button>
                </div>
              </form>
            ) : null}
          </header>
          {!translated ? (
            <>
              <nav className={styles.guideLinks} aria-label={t.guides.mostUsed}>
                {essentials.map((item) => <Link key={item.href} href={item.href} prefetch={false}>{item.label}<span aria-hidden="true">→</span></Link>)}
              </nav>
              <div className={styles.guideGroups}>
                {homeTaskGroups.map((group) => (
                  <details key={group.id}>
                    <summary>{group.title}</summary>
                    <ul>{group.links.map((link) => <li key={link.href}><Link href={link.href} prefetch={false}>{link.label}</Link></li>)}</ul>
                  </details>
                ))}
              </div>
              <nav className={styles.guideTopics} aria-label={t.guides.byTopic}>
                <Link href="/blog" prefetch={false}>{t.guides.all}</Link>
                {GUIDE_TOPICS.map((topic) => <Link key={topic.id} href={guideListingHref({ topic: topic.id })} prefetch={false}>{topic.label}</Link>)}
              </nav>
            </>
          ) : (
            <>
              <nav className={styles.guideLinks} aria-label={old?.essentialsTitle ?? t.guides.mostUsed}>
                {(old?.essentials ?? []).map((item) => <Link key={item.label} href={item.href} prefetch={false} hrefLang={item.english ? 'en' : undefined}>{item.label}{item.english ? en : null}<span aria-hidden="true">{t.arrow}</span></Link>)}
              </nav>
              <nav className={styles.guideTopics} aria-label={t.guides.byTopic}>
                {old?.searchLabel ? <Link href={`/${locale}/blog`} prefetch={false}>{t.guides.all}</Link> : null}
                <Link href="/blog" prefetch={false} hrefLang="en">{old?.moreGuides ?? t.guides.all}{en}</Link>
              </nav>
            </>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`} id="advisor" aria-labelledby="advisor-title">
        <span id="contact" />
        <span id="trip-enquiry" />
        <div className={`${styles.wrap} ${styles.advisor}`}>
          <div data-reveal>
            <p className={styles.label}>{t.advisor.label}</p>
            <h2 id="advisor-title">{t.advisor.title[0]} <em>{t.advisor.title[1]}</em></h2>
            <p style={{ color: 'rgb(255 255 255 / 0.8)' }}>{t.advisor.lede}</p>
            <ol className={styles.afterSend}>
              {t.advisor.after.map((item, index) => <li key={item} style={{ '--i': index } as React.CSSProperties}><b>{index + 1}</b>{item}</li>)}
            </ol>
          </div>
          <div data-reveal style={{ '--d': '120ms' } as React.CSSProperties}><AdvisorForm page={base || '/'} {...form} /></div>
        </div>
      </section>
    </Shell>
  );
}
