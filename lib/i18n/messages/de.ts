// German text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Aufenthalt planen', contactHref: '/de#contact', language: 'Sprache', navigation: 'Hauptnavigation', open: 'Menü öffnen', close: 'Menü schließen', menu: 'Ihr Weg in die Türkei', search: 'Ratgeber suchen', guideTopics: 'Themen in Blog und Ratgebern', help: 'Hilfe im Notfall',
  groups: [
    {
      id: 'private', label: 'Private Reisen', href: '/services/tourism',
      description: 'Eine Reise nach Ihren Interessen, Ihrer Zeit und Ihrem Tempo.',
      overview: 'Private Reisen entdecken',
      links: [
        { label: 'Reiseziele entdecken', href: '/all-turkiye-destinations' },
        { label: 'Kultur, Kulinarik & Erlebnisse', href: '/blog?topic=experiences' },
        { label: 'Vor der Reise', href: '/blog?topic=planning' },
        { label: 'Die passende Reisezeit', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Gesundheitsreisen', href: '/services/medical-tourism',
      description: 'Optionen verstehen, Fragen vorbereiten und die Reise rund um Ihre Behandlung planen.',
      overview: 'Ratgeber lesen',
      links: [
        { label: 'Klinik und Anbieter prüfen', href: '/blog?topic=health&focus=verification' },
        { label: 'Kosten & schriftliche Angebote', href: '/blog?topic=health&focus=costs' },
        { label: 'Erholung & Reiseplanung', href: '/blog?topic=health&focus=recovery' },
        { label: 'Patientenrechte & Datenschutz', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Reiseziele', href: '/all-turkiye-destinations',
      description: 'Finden Sie Ihre Türkei – vom Stadtaufenthalt bis zur ruhigen Küste.',
      overview: 'Alle Reiseziele entdecken',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Kappadokien', href: '/destinations/cappadocia' },
        { label: 'Ephesos', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Reiseziele vergleichen', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog & Ratgeber', href: '/de/blog',
      description: 'Praktische Antworten auf die Fragen vor Ihrer Reise.',
      overview: 'Alle Artikel ansehen',
      links: [
        { label: 'Ratgeber suchen', href: '/de/blog#guide-search' },
        { label: 'Gesundheitsreisen', href: '/blog?topic=health' },
        { label: 'Reiseziele & Routen', href: '/blog?topic=destinations' },
        { label: 'Unterkünfte & Erlebnisse', href: '/blog?topic=experiences' },
        { label: 'Vor der Reise', href: '/blog?topic=planning' },
        { label: 'Jahreszeiten & Veranstaltungen', href: '/blog?topic=seasons' },
        { label: 'Geschäftsreisen & Leben in der Türkei', href: '/blog?topic=business' },
        { label: 'Hilfe im Notfall', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Über ITO', href: '/de/about',
      description: 'Lernen Sie ITO, unseren Ablauf und unsere redaktionellen Grundsätze kennen.',
      overview: 'ITO kennenlernen',
      links: [
        { label: 'Ablauf & Servicegebühren', href: '/how-we-work' },
        { label: 'Kriterien der Anbieterprüfung', href: '/standard' },
        { label: 'Redaktionelle Richtlinien', href: '/editorial-policy' },
        { label: 'Unternehmensangaben', href: '/legal-notice' },
        { label: 'ITO kontaktieren', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Was führt Sie in die Türkei?', 'Was planen Sie für Ihre Reise?', 'Wie können wir Sie erreichen?'],
  interest: 'Interesse', interestPlaceholder: 'Bitte Interesse auswählen',
  interests: ['Private Reiseplanung', 'Allgemeine Frage'],
  unavailable: 'Für diese Leistung sind Online-Anfragen derzeit nicht verfügbar.',
  timeline: 'Gewünschter Zeitraum', timelinePlaceholder: 'Bitte Zeitraum auswählen',
  timelines: ['Innerhalb von 2 Wochen', 'In 2–4 Wochen', 'In 1–2 Monaten', 'In 2–3 Monaten', 'In 3–6 Monaten', 'Frühestens in 6 Monaten', 'Noch unentschieden'],
  optional: 'Optional',
  tripLabels: { groupSize: 'Anzahl der Reisenden', destination: 'Welche Regionen kommen infrage?', support: 'Wobei wünschen Sie Unterstützung?' },
  destinations: ['Istanbul', 'Kappadokien', 'Ägäisküste', 'Mittelmeerküste', 'Mehrere Regionen', 'Eine andere Region', 'Noch unentschieden'],
  support: ['Reiseroute', 'Unterkunftsauswahl', 'Transportmöglichkeiten', 'Gesamte Reiseplanung'],
  styles: ['Kultur & Stadtleben', 'Kulinarik & lokale Erlebnisse', 'Küste & entspanntes Reisen', 'Familienreise'],
  stylesLabel: 'Was möchten Sie entdecken?',
  tripNote: 'Was ist Ihnen auf dieser Reise besonders wichtig?',
  samples: {
    'istanbul-3-days': 'Ausgehend von der dreitägigen Istanbul-Route',
    'istanbul-food-days': 'Kulinarische Tage in Istanbul',
    'kas-3-days': 'Drei entspannte Tage in Kaş',
    'turkiye-5-days': 'Fünf Tage in Istanbul und Kappadokien',
    'istanbul-car-free-family': 'Istanbul mit Kindern ohne Auto',
  },
  removeSample: 'Beispiel entfernen',
  questionTitle: 'Was möchten Sie fragen?',
  question: 'Ihre Frage',
  questionHelp: `Verwenden Sie bis zu ${QUESTION_LIMIT} Zeichen. Geben Sie keine Gesundheitsinformationen, Ausweisnummern oder Zahlungsdaten an.`,
  name: 'Ihr Name', namePlaceholder: 'Vollständiger Name', country: 'Land', countryPlaceholder: 'Deutschland, Österreich, Schweiz…',
  contact: 'Gewünschter Kontaktweg', contactPlaceholder: 'Bitte Kontaktweg auswählen',
  contacts: ['E-Mail', 'WhatsApp', 'Telefonanruf', 'Videogespräch'],
  email: 'E-Mail', phone: 'Telefonnummer', phoneHelp: 'Mit Landesvorwahl eingeben, zum Beispiel +49 151 12345678.',
  back: 'Zurück', next: 'Weiter →', send: 'Anfrage senden', sending: 'Wird gesendet…', retry: 'Erneut versuchen',
  errors: { select: 'Bitte wählen Sie eine Option.', required: 'Dieses Feld ist erforderlich.', email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', phone: 'Bitte geben Sie eine gültige Telefonnummer mit + und Landesvorwahl ein.', question: 'Schreiben Sie eine kurze Nachricht als einfachen Text.' },
  failure: 'Wir konnten den Eingang nicht bestätigen. Ihre Angaben bleiben im Formular erhalten. Sie können es erneut versuchen oder ITO direkt kontaktieren.',
  successTitle: 'Vielen Dank. Ihre Anfrage wurde erfasst.',
  successTrip: 'Das ITO-Team prüft Ihre Anfrage und bespricht mit Ihnen Ihre Reiseroute und den gewünschten Planungsumfang.',
  successQuestion: 'Das ITO-Team prüft Ihre Frage.',
  successChannels: ['Wir antworten Ihnen per E-Mail.', 'Wir schreiben Ihnen über WhatsApp.', 'Wir rufen Sie unter der angegebenen Nummer an.', 'Wir schreiben Ihnen per E-Mail, um ein Videogespräch zu vereinbaren.'],
  whatsapp: 'Über WhatsApp schreiben', directEmail: 'ITO per E-Mail kontaktieren',
  safety: 'Bitte lassen Sie medizinische Berichte, Fotos, Ausweisdokumente und Zahlungsdaten in Ihrer ersten Nachricht weg.',
  privacy: 'Wir verwenden diese Angaben, um Ihre Anfrage zu beantworten.', privacyLink: 'Datenschutzerklärung',
  step: 'Schritt {step} von {total}',
  privacyHref: '/de/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Fragen Sie ITO',
  title: 'Haben Sie eine Frage zu Ihrer Reise?',
  lede: 'Hinterlassen Sie Ihre Angaben, und ein Mitglied des ITO-Teams antwortet Ihnen persönlich. Unverbindlich und ohne automatisierte Verkaufsanrufe.',
  points: ['Jede Anfrage wird von einem Menschen gelesen', 'Antwort per E-Mail, WhatsApp, Telefon oder Video', 'Unabhängige Planung, bezahlt von Ihnen, nicht von Anbietern'],
  trip: 'Private Reiseplanung', other: 'Allgemeine Frage',
};

export const home: HomeMessages = {
  skip: 'Zum Inhalt', eyebrow: 'Ihr unabhängiger Wegweiser für die Türkei',
  title: 'Die Türkei entdecken. Gut vorbereitet.',
  intro: 'Reiseziele vergleichen, praktische Ratgeber lesen oder Ihre private Reise mit ITO planen.',
  photoAlt: 'Die Skyline von Istanbul mit Moscheeminaretten vor einem orangefarbenen Abendhimmel', caption: 'Istanbul in der Abenddämmerung',
  browse: 'Deutschsprachige Artikel lesen', browseHref: '/de/blog', searchLabel: 'Deutschsprachige Reiseführer durchsuchen',
  searchHelp: 'Suchen Sie nach einer Stadt oder einem Thema in den deutschsprachigen Artikeln. Weitere Themen finden Sie auch in der englischen Sammlung.', searchButton: 'Suchen', searchPlaceholder: 'Stadt oder Thema', moreGuides: 'Englische Reiseführer lesen',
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
  ], processLink: 'Ablauf und Servicegebühren', aboutTitle: 'Über ITO', aboutCopy: 'Reiseführer zur eigenen Vorbereitung und persönliche Planung, wenn Sie Unterstützung benötigen.', aboutLink: 'ITO kennenlernen', aboutHref: '/de/about',
  contactTitle: 'Was möchten Sie planen?', contactCopy: 'Fragen Sie eine private Reiseplanung an oder stellen Sie eine allgemeine Frage.', contactNote: 'Bitte senden Sie in Ihrer ersten Anfrage keine Gesundheitsdaten, medizinischen Unterlagen, Ausweisdokumente oder Zahlungsdaten.',
  privateInterest: 'Private Reiseplanung', otherInterest: 'Eine allgemeine Frage', footerLabel: 'Informationen zu ITO',
  footerLinks: [
    { label: 'Datenschutz', href: '/de/privacy' },
    { label: 'AGB', href: '/de/terms' },
    { label: 'Impressum', href: '/de/impressum' },
  ],
};

export const footer: FooterMessages = {
  home: '/de', homeLabel: 'ITO. Itinerary of Türkiye, Startseite', navLabel: 'Fußzeile', legalLabel: 'Rechtliches',
  groups: [
    { title: 'Türkei entdecken', links: [{ label: 'The ITO List', href: '/de/the-ito-list' }, { label: 'Deutschsprachige Ratgeber', href: '/de/blog' }, { label: 'Weitere Reisethemen', href: '/de/future-services' }] },
    { title: 'Mit ITO planen', links: [{ label: 'Leistungen', href: '/de/services' }, { label: 'Kontakt', href: '/de#contact' }] },
    { title: 'Über ITO', links: [{ label: 'Über uns', href: '/de/about' }] },
  ],
  legal: [{ label: 'Datenschutz', href: '/de/privacy' }, { label: 'AGB', href: '/de/terms' }, { label: 'Impressum', href: '/de/impressum' }],
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: Kliniken, Hotels, Restaurants und Transfers in der Türkei', description: 'Haartransplantations- und Zahnkliniken, Hotels, Restaurants und Transferfirmen in der Türkei, jeweils anhand veröffentlichter Fragen geprüft. Jede Angabe zeigt, von wem sie stammt.' },
  eyebrow: 'Ein Leitfaden auf Grundlage öffentlich zugänglicher Informationen',
  lede: 'Orte in der Türkei, die wir anhand derselben veröffentlichten Fragen geprüft haben. Wir nehmen von keinem dieser Orte Geld. Jedes Profil zeigt, was eine unabhängige Quelle sagt, was der Ort über sich selbst sagt und was wir noch nicht wissen.',
  stats: { examined: 'Geprüfte Orte', published: 'Veröffentlichte Profile', leftOut: 'Nicht aufgenommen' },
  note: 'Zuletzt aktualisiert am {date}. Die Reihenfolge ist alphabetisch. Sie ist keine Rangliste, und nichts auf dieser Seite ist eine medizinische Beratung.',
  tiers: {
    list: { label: 'Auf der ITO List', meaning: 'Jede Aufnahmefrage wurde durch eine Quelle bestätigt, die wir nennen können.' },
    reviewed: { label: 'Geprüft', meaning: 'Wir haben die öffentlich zugänglichen Unterlagen gelesen. Mindestens eine Aufnahmefrage ist noch offen.' },
  },
  categories: {
    hair: { label: 'Haartransplantation', lede: 'Chirurgen und Kliniken in Istanbul, anhand von fünf Fragen geprüft.' },
    dental: { label: 'Zahnbehandlung', lede: 'Zahnkliniken, anhand derselben fünf Fragen geprüft.' },
    hotel: { label: 'Hotels', lede: 'Unterkünfte, die bereits von einer unabhängigen Auswahl hervorgehoben wurden.' },
    restaurant: { label: 'Restaurants', lede: 'Restaurants aus einem unabhängigen Führer, mit der Prüfung, ob auch Einheimische dort essen.' },
    transfer: { label: 'VIP-Transfers', lede: 'Transferfirmen, geprüft auf Genehmigungen und einen festen schriftlichen Preis.' },
  },
  profiles: 'Die Profile sind auf Englisch verfasst.',
  leftOut: { title: 'Wen wir nicht aufgenommen haben', text: 'Orte, die wir nicht aufnehmen, nennen wir nicht beim Namen. Grund und Anzahl veröffentlichen wir auf der englischen Seite.' },
  cta: { title: ['Sollen wir einen Ort', 'für Sie prüfen?'], text: 'Schreiben Sie uns, welche Klinik, welches Hotel oder welche Firma Sie in Betracht ziehen und was Sie wissen möchten.', href: '/de#contact', action: 'Anfrage senden' },
  byline: 'Recherchiert vom ITO-Redaktionsteam. ITO erhält von keinem Ort auf dieser Seite Geld.',
};
