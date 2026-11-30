import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from './SiteHeader';
import LeadForm from './LeadForm';
import LocalizedDocumentLanguage from './LocalizedDocumentLanguage';
import styles from './LocalizedHome.module.css';

type Locale = 'de' | 'ru';
type Resource = { label: string; description: string; href: string; english?: boolean };
type Copy = {
  skip: string; eyebrow: string; title: string; intro: string; photoAlt: string; caption: string;
  browse: string; browseHref: string; browseEnglish?: boolean; searchLabel: string; searchHelp: string; searchButton: string;
  essentialsTitle: string; essentials: Resource[]; planningTitle: string; planningIntro: string;
  tourismTitle: string; tourismCopy: string; tourismAction: string; healthTitle: string; healthCopy: string; healthAction: string;
  healthGuide: Resource; placesTitle: string; places: Resource[]; processTitle: string; steps: { title: string; copy: string }[];
  processLink: string; aboutTitle: string; aboutCopy: string; aboutLink: string; contactTitle: string; contactCopy: string; contactNote: string;
  privateInterest: string; otherInterest: string; footerLabel: string; privacy: string; terms: string; company: string;
};

const copy: Record<Locale, Copy> = {
  de: {
    skip: 'Zum Inhalt', eyebrow: 'Ihr unabhängiger Wegweiser für die Türkei',
    title: 'Die Türkei entdecken. Gut vorbereitet.',
    intro: 'Reiseziele vergleichen, praktische Ratgeber lesen oder Ihre private Reise mit ITO planen.',
    photoAlt: 'Die Skyline von Istanbul mit Moscheeminaretten vor einem orangefarbenen Abendhimmel', caption: 'Istanbul in der Abenddämmerung',
    browse: 'Deutschsprachige Artikel lesen', browseHref: '/de/blog', searchLabel: 'Deutschsprachige Reiseführer durchsuchen',
    searchHelp: 'Suchen Sie nach einer Stadt oder einem Thema in den deutschsprachigen Artikeln. Weitere Themen finden Sie auch in der englischen Sammlung.', searchButton: 'Suchen',
    essentialsTitle: 'Wichtig vor der Reise',
    essentials: [
      { label: 'Visum & Einreise', description: 'Reisedokumente und Einreise vorbereiten', href: '/de/blog/turkey-visa-travel-requirements-2026' },
      { label: 'Verkehr in Istanbul', description: 'Metro, Straßenbahn und Fähren', href: '/de/blog/istanbul-public-transport-tourist-guide' },
      { label: 'Reisebudget', description: 'Englische Artikel zu Kosten und Budget', href: '/blog?q=budget', english: true },
      { label: 'Unterkunft in Kappadokien', description: 'Die passende Ausgangsbasis finden', href: '/de/blog/cappadocia-where-to-stay-base-town' },
      { label: 'SIM & mobiles Internet', description: 'Verbindung für die Ankunft planen', href: '/de/blog/turkiye-mobile-data-sim-esim-visitors' },
      { label: 'Hilfe im Notfall', description: 'Notruf und offizielle Kontaktstellen', href: '/urgent-help', english: true },
    ],
    planningTitle: 'Welche Reise planen Sie?', planningIntro: 'Für die private Reiseplanung vereinbaren wir Leistungsumfang und Servicegebühr vorab schriftlich. Kosten anderer Anbieter werden separat ausgewiesen.',
    tourismTitle: 'Private Reisen', tourismCopy: 'Eine Route nach Ihren Interessen, Ihrer Zeit und Ihrem Tempo. Wir besprechen, welche Unterstützung Sie bei Unterkunft, Guides oder Transfers benötigen.', tourismAction: 'Private Reiseplanung ansehen',
    healthTitle: 'Ratgeber zu Gesundheitsreisen', healthCopy: 'Lesen Sie, wie Sie Informationen zu einer Klinik prüfen, Angebote vergleichen und Fragen zur Nachsorge vorbereiten können. Ihr Behandlungsteam berät Sie zu medizinischen Entscheidungen.', healthAction: 'Informationsübersicht lesen',
    healthGuide: { label: 'Deutschsprachige Artikel finden', description: 'Lesen Sie allgemeine Informationen zur Vorbereitung.', href: '/de/blog?q=Gesundheitsreisen' },
    placesTitle: 'Ein guter Ausgangspunkt.', places: [
      { label: 'Istanbul', description: 'Eine Route für den ersten Besuch planen.', href: '/de/blog/istanbul-itinerary-3-5-7-days' },
      { label: 'Kappadokien', description: 'Orte und Unterkünfte als Ausgangsbasis vergleichen.', href: '/de/blog/cappadocia-where-to-stay-base-town' },
      { label: 'Antalya & die Riviera', description: 'Die Küstenregionen für Ihre Reise einordnen.', href: '/de/blog/turkish-riviera-antalya-bodrum-fethiye-guide' },
    ],
    processTitle: 'Erst klären. Dann entscheiden.', steps: [
      { title: 'Ihre Pläne schildern', copy: 'Nennen Sie Reiseanlass, mögliche Termine und die Unterstützung, die Sie suchen.' },
      { title: 'Den Umfang besprechen', copy: 'Wir klären, was ITO übernehmen kann und was bei Ihnen oder einem anderen Anbieter bleibt.' },
      { title: 'Schriftlich vereinbaren', copy: 'Prüfen Sie Servicegebühr, enthaltene Arbeit und getrennte Anbieterkosten, bevor bezahlte Arbeit beginnt.' },
    ], processLink: 'Ablauf und Servicegebühren', aboutTitle: 'Über ITO', aboutCopy: 'Reiseführer zur eigenen Vorbereitung und persönliche Planung, wenn Sie Unterstützung benötigen.', aboutLink: 'ITO kennenlernen',
    contactTitle: 'Was möchten Sie planen?', contactCopy: 'Fragen Sie eine private Reiseplanung an oder stellen Sie eine allgemeine Frage.', contactNote: 'Bitte senden Sie in Ihrer ersten Anfrage keine Gesundheitsdaten, medizinischen Unterlagen, Ausweisdokumente oder Zahlungsdaten.',
    privateInterest: 'Private Reiseplanung', otherInterest: 'Eine allgemeine Frage', footerLabel: 'Informationen zu ITO', privacy: 'Datenschutz', terms: 'AGB', company: 'Impressum',
  },
  ru: {
    skip: 'Перейти к содержанию', eyebrow: 'Независимый путеводитель по Турции',
    title: 'Откройте Турцию. Подготовьтесь к поездке.',
    intro: 'Сравните направления, прочитайте практические путеводители или спланируйте частную поездку с ITO.',
    photoAlt: 'Минареты и городской пейзаж Стамбула на фоне оранжевого закатного неба', caption: 'Вечерний Стамбул',
    browse: 'Открыть путеводители', browseHref: '/blog', browseEnglish: true, searchLabel: 'Поиск по англоязычным путеводителям',
    searchHelp: 'Материалы и результаты поиска доступны на английском. Введите английский запрос, например «airport transfer» или «recovery». Русскоязычной коллекции путеводителей пока нет.', searchButton: 'Найти',
    essentialsTitle: 'Что проверить перед поездкой', essentials: [
      { label: 'Виза и въезд', description: 'Документы и подготовка к въезду', href: '/blog/turkey-visa-travel-requirements-2026', english: true },
      { label: 'Транспорт в Стамбуле', description: 'Метро, трамваи и паромы', href: '/blog/istanbul-public-transport-tourist-guide', english: true },
      { label: 'Бюджет поездки', description: 'Материалы о расходах и бюджете', href: '/blog?q=budget', english: true },
      { label: 'Где остановиться', description: 'Выбор места проживания', href: '/blog?q=where+to+stay', english: true },
      { label: 'SIM и интернет', description: 'Связь после прибытия', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
      { label: 'Экстренная помощь', description: 'Экстренный номер и официальные контакты', href: '/urgent-help', english: true },
    ],
    planningTitle: 'Какую поездку вы планируете?', planningIntro: 'Объём и стоимость планирования частной поездки согласуются письменно до начала работы. Расходы на услуги других поставщиков указываются отдельно.',
    tourismTitle: 'Частные путешествия', tourismCopy: 'Маршрут с учётом ваших интересов, времени и темпа. Обсудим, нужна ли помощь с размещением, гидами или трансферами.', tourismAction: 'О планировании путешествия',
    healthTitle: 'Материалы о поездках на лечение', healthCopy: 'Почитайте, как проверить сведения о клинике, сравнить письменные предложения и подготовить вопросы о наблюдении после поездки. Медицинские решения обсуждайте с лечащим специалистом.', healthAction: 'Читать справочные материалы',
    healthGuide: { label: 'Смотреть все материалы по теме', description: 'Почитайте общие рекомендации по подготовке.', href: '/blog?topic=health', english: true },
    placesTitle: 'С чего начать знакомство.', places: [
      { label: 'Стамбул', description: 'Районы, музеи и прогулки у Босфора.', href: '/destinations/istanbul', english: true },
      { label: 'Каппадокия', description: 'Долины, скальные города и выбор места для проживания.', href: '/destinations/cappadocia', english: true },
      { label: 'Анталья', description: 'Старый город, побережье и древние памятники.', href: '/destinations/antalya', english: true },
    ],
    processTitle: 'Сначала ясность. Затем решение.', steps: [
      { title: 'Расскажите о планах', copy: 'Укажите цель поездки, возможные даты и помощь, которую вы ищете.' },
      { title: 'Обсудите объём работы', copy: 'Определим, что может координировать ITO, а что остаётся за вами или другим поставщиком.' },
      { title: 'Согласуйте письменно', copy: 'До начала платной работы проверьте стоимость услуг ITO, состав работы и отдельные расходы поставщиков.' },
    ], processLink: 'Порядок работы и стоимость услуг', aboutTitle: 'Об ITO', aboutCopy: 'Путеводители для самостоятельной подготовки и личная помощь в планировании, когда она нужна.', aboutLink: 'Познакомиться с ITO',
    contactTitle: 'Что вы хотите спланировать?', contactCopy: 'Запросите помощь с частной поездкой или задайте общий вопрос.', contactNote: 'В первом обращении не отправляйте сведения о здоровье, медицинские документы, удостоверения личности или платёжные данные.',
    privateInterest: 'Планирование частной поездки', otherInterest: 'Общий вопрос', footerLabel: 'Информация об ITO', privacy: 'Конфиденциальность', terms: 'Условия', company: 'Информация о компании',
  },
};

const placePhotos = ['/images/dest/istanbul.jpg', '/images/dest/cappadocia.jpg', '/images/dest/antalya.jpg'];

export default function LocalizedHome({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return <div className={styles.home} lang={locale} id="top">
    <LocalizedDocumentLanguage locale={locale} />
    <a className={styles.skip} href="#localized-main">{t.skip}</a>
    <SiteHeader locale={locale} />
    <main id="localized-main" tabIndex={-1}>
      <div className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="localized-title">
          <div className={styles.heroCopy}><p className={styles.eyebrow}>{t.eyebrow}</p><h1 id="localized-title">{t.title}</h1><p>{t.intro}</p>
            <Link className={styles.browse} href={t.browseHref}>{t.browse}{t.browseEnglish && <span className={styles.language} lang="en">English</span>}<span aria-hidden="true">↗</span></Link>
          </div>
          <figure className={styles.heroPhoto}><Image src="/images/dest/istanbul.jpg" alt={t.photoAlt} fill preload sizes="(max-width: 760px) 100vw, 48vw" /><figcaption>{t.caption}</figcaption></figure>
        </section>
        <section className={styles.searchSection} aria-label={t.searchLabel}>
          <form action={locale === 'de' ? '/de/blog' : '/blog'} method="get" className={styles.search} role="search"><label htmlFor="localized-guide-query">{t.searchLabel}</label><div><input id="localized-guide-query" name="q" type="search" maxLength={160} placeholder={locale === 'de' ? 'Stadt oder Thema' : 'Istanbul, airport transfer, recovery'} aria-describedby="localized-search-help" /><button type="submit">{t.searchButton}</button></div></form>
          <p id="localized-search-help">{t.searchHelp}</p>
          {locale === 'de' && <Link className={styles.moreGuides} href="/blog">Englische Reiseführer lesen<span className={styles.language} lang="en">English</span></Link>}
        </section>
        <section className={styles.section} aria-labelledby="localized-planning-title">
          <div className={styles.sectionHeading}><h2 id="localized-planning-title">{t.planningTitle}</h2><p>{t.planningIntro}</p></div>
          <div className={styles.planning}>
            <article id="tourism"><span className={styles.number} aria-hidden="true">01</span><h3>{t.tourismTitle}</h3><p>{t.tourismCopy}</p><Link href="/services/tourism">{t.tourismAction}<span className={styles.language} lang="en">English</span></Link></article>
            <article id="health"><span className={styles.number} aria-hidden="true">02</span><h3>{t.healthTitle}</h3><p>{t.healthCopy}</p><Link href="/services/medical-tourism" hrefLang="en">{t.healthAction}<span className={styles.language} lang="en">English</span></Link><Link className={styles.secondary} href={t.healthGuide.href} hrefLang={t.healthGuide.english ? 'en' : locale}>{t.healthGuide.label}{t.healthGuide.english && <span className={styles.language} lang="en">English</span>}</Link></article>
          </div>
        </section>
        <nav className={styles.section} aria-labelledby="localized-essentials-title"><h2 id="localized-essentials-title">{t.essentialsTitle}</h2><div className={styles.essentials}>{t.essentials.map(item => <Link href={item.href} key={item.label} prefetch={false}><strong>{item.label}</strong><span>{item.description}</span>{item.english && <span className={styles.language} lang="en">English</span>}</Link>)}</div></nav>
        <section className={styles.section} aria-labelledby="localized-places-title"><h2 id="localized-places-title">{t.placesTitle}</h2><div className={styles.places}>{t.places.map((place, index) => <Link href={place.href} key={place.label} className={styles.place}><div className={styles.placePhoto}><Image src={placePhotos[index]} alt="" fill sizes="(max-width: 600px) 100vw, 33vw" /></div><div className={styles.placeCopy}><h3>{place.label}</h3><p>{place.description}</p>{place.english && <span className={styles.language} lang="en">English</span>}</div></Link>)}</div></section>
        <section className={`${styles.section} ${styles.process}`} id="how-it-works" aria-labelledby="localized-process-title"><h2 id="localized-process-title">{t.processTitle}</h2><ol>{t.steps.map(step => <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol><Link href="/how-we-work">{t.processLink}<span className={styles.language} lang="en">English</span></Link></section>
        <section className={styles.about} id="about" aria-labelledby="localized-about-title"><div><h2 id="localized-about-title">{t.aboutTitle}</h2><p>{t.aboutCopy}</p></div><Link href={`/${locale}/about`}>{t.aboutLink}<span aria-hidden="true">↗</span></Link></section>
        <section className={`${styles.section} ${styles.contact}`} id="contact" aria-labelledby="localized-contact-title"><div><h2 id="localized-contact-title">{t.contactTitle}</h2><p>{t.contactCopy}</p><p className={styles.note}>{t.contactNote}</p></div><LeadForm locale={locale} interestOptions={[{ value: 'Tourism', label: t.privateInterest }, { value: 'Other', label: t.otherInterest }]} /></section>
        <footer className={styles.footer}><Link href={`/${locale}`} aria-label="Itinerary of Türkiye">ito.</Link><nav aria-label={t.footerLabel}><Link href={`/${locale}/about`}>{t.aboutTitle}</Link><Link href={locale === 'de' ? '/de/privacy' : '/privacy'}>{t.privacy}{locale === 'ru' && <span className={styles.language} lang="en">English</span>}</Link><Link href={locale === 'de' ? '/de/terms' : '/terms'}>{t.terms}{locale === 'ru' && <span className={styles.language} lang="en">English</span>}</Link><Link href={locale === 'de' ? '/de/impressum' : '/legal-notice'}>{t.company}{locale === 'ru' && <span className={styles.language} lang="en">English</span>}</Link></nav><small>© {new Date().getUTCFullYear()} Itinerary of Türkiye</small></footer>
      </div>
    </main>
  </div>;
}
