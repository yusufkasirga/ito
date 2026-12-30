// Dutch text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in the Netherlands and Flanders with the informal "je"
// that Dutch travel sites use, not translated line by line. Guides are still
// English, so their links carry `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Plan je bezoek', language: 'Taal', navigation: 'Hoofdmenu', open: 'Menu openen', close: 'Menu sluiten', menu: 'Jouw weg naar Turkije', search: 'Zoek in de gidsen', guideTopics: 'Onderwerpen van blog en gidsen', help: 'Dringende hulp',
  contactHref: '/nl#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Privéreizen', href: '/nl/services',
      description: 'Een reis rond jouw interesses, je data en het tempo dat bij je past.',
      overview: 'Bekijk hoe we privéreizen plannen',
      links: [
        { label: 'Ontdek de bestemmingen', href: '/all-turkiye-destinations' },
        { label: 'Cultuur, eten en ervaringen', href: '/blog?topic=experiences' },
        { label: 'Voor vertrek', href: '/blog?topic=planning' },
        { label: 'Beste reistijd', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Medisch toerisme', href: '/services/medical-tourism',
      description: 'Begrijp je opties, bereid je vragen voor en plan je reis rond de behandeling.',
      overview: 'Lees de gidsen',
      links: [
        { label: 'Kliniek en arts controleren', href: '/blog?topic=health&focus=verification' },
        { label: 'Kosten en schriftelijke offertes', href: '/blog?topic=health&focus=costs' },
        { label: 'Herstel en reisplanning', href: '/blog?topic=health&focus=recovery' },
        { label: 'Patiëntenrechten en privacy', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Bestemmingen', href: '/all-turkiye-destinations',
      description: 'Vind jouw Turkije: van een paar dagen stad tot een rustige kust.',
      overview: 'Alle bestemmingen',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Cappadocië', href: '/destinations/cappadocia' },
        { label: 'Efeze', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Bestemmingen vergelijken', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog en gidsen', href: '/blog',
      description: 'Praktische antwoorden op de vragen die je vóór je reis hebt.',
      overview: 'Alle artikelen',
      links: [
        { label: 'Zoek in de gidsen', href: '/blog#guide-search' },
        { label: 'Medisch toerisme', href: '/blog?topic=health' },
        { label: 'Bestemmingen en routes', href: '/blog?topic=destinations' },
        { label: 'Verblijf en ervaringen', href: '/blog?topic=experiences' },
        { label: 'Voor vertrek', href: '/blog?topic=planning' },
        { label: 'Seizoenen en evenementen', href: '/blog?topic=seasons' },
        { label: 'Zakendoen en wonen in Turkije', href: '/blog?topic=business' },
        { label: 'Dringende hulp', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Over ITO', href: '/about',
      description: 'Maak kennis met ITO, onze werkwijze en onze redactionele uitgangspunten.',
      overview: 'Maak kennis',
      links: [
        { label: 'Werkwijze en servicekosten', href: '/how-we-work' },
        { label: 'Criteria voor het beoordelen van aanbieders', href: '/standard' },
        { label: 'Redactioneel beleid', href: '/editorial-policy' },
        { label: 'Bedrijfsgegevens', href: '/legal-notice' },
        { label: 'Contact met ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Wat brengt je naar Turkije?', 'Wat voor reis heb je in gedachten?', 'Hoe kunnen we je bereiken?'],
  interest: 'Waar gaat je aanvraag over', interestPlaceholder: 'Kies een onderwerp',
  interests: ['Planning van een privéreis', 'Algemene vraag'],
  unavailable: 'Voor deze dienst zijn online aanvragen nu niet mogelijk.',
  timeline: 'Wanneer wil je reizen?', timelinePlaceholder: 'Kies een periode bij benadering',
  timelines: ['Binnen 2 weken', 'Over 2 tot 4 weken', 'Over 1 tot 2 maanden', 'Over 2 tot 3 maanden', 'Over 3 tot 6 maanden', 'Over meer dan 6 maanden', 'Weet ik nog niet'],
  optional: 'Optioneel',
  tripLabels: { groupSize: 'Aantal reizigers', destination: 'Plekken waar je aan denkt', support: 'Waarbij wil je hulp?' },
  destinations: ['Istanbul', 'Cappadocië', 'Egeïsche kust', 'Middellandse Zeekust', 'Meerdere regio’s', 'Een andere regio', 'Weet ik nog niet'],
  support: ['Reisroute', 'Keuze van verblijf', 'Vervoer ter plaatse', 'De hele reis plannen'],
  styles: ['Cultuur en stadsleven', 'Eten en lokale ervaringen', 'Kust en rustig reizen', 'Reizen met het gezin'],
  stylesLabel: 'Wat wil je ontdekken?',
  tripNote: 'Wat vind je het belangrijkst aan deze reis?',
  samples: {
    'istanbul-3-days': 'Op basis van de driedaagse route door Istanbul',
    'istanbul-food-days': 'Culinaire dagen in Istanbul',
    'kas-3-days': 'Drie rustige dagen in Kaş',
    'turkiye-5-days': 'Vijf dagen Istanbul en Cappadocië',
    'istanbul-car-free-family': 'Istanbul met kinderen, zonder auto',
  },
  removeSample: 'Voorbeeld verwijderen',
  questionTitle: 'Wat wil je vragen?',
  question: 'Je vraag',
  questionHelp: `Maximaal ${QUESTION_LIMIT} tekens. Vermeld geen gezondheidsgegevens, identiteitsnummers of betaalgegevens.`,
  name: 'Je naam', namePlaceholder: 'Volledige naam', country: 'Land', countryPlaceholder: 'Nederland, België…',
  contact: 'Hoe wil je contact', contactPlaceholder: 'Kies een manier',
  contacts: ['E-mail', 'WhatsApp', 'Telefoongesprek', 'Videogesprek'],
  email: 'E-mail', phone: 'Telefoonnummer', phoneHelp: 'Vul het nummer in met landcode, bijvoorbeeld +31 6 12345678.',
  back: 'Terug', next: 'Verder →', send: 'Aanvraag versturen', sending: 'Bezig met versturen…', retry: 'Opnieuw proberen',
  errors: { select: 'Kies een van de opties.', required: 'Dit veld is verplicht.', email: 'Vul een geldig e-mailadres in.', phone: 'Vul een geldig telefoonnummer in, met + en landcode.', question: 'Schrijf een kort bericht in gewone tekst.' },
  failure: 'We konden de ontvangst niet bevestigen. Je gegevens staan nog in het formulier. Probeer het opnieuw of neem rechtstreeks contact op met ITO.',
  successTitle: 'Bedankt. Je aanvraag is geregistreerd.',
  successTrip: 'Het team van ITO bekijkt je aanvraag en bespreekt met je de route en wat je bij de planning nodig hebt.',
  successQuestion: 'Het team van ITO bekijkt je vraag.',
  successChannels: ['We antwoorden per e-mail.', 'We sturen je een bericht via WhatsApp.', 'We bellen je op het nummer dat je hebt opgegeven.', 'We mailen je om een videogesprek in te plannen.'],
  whatsapp: 'Stuur ons een WhatsApp-bericht', directEmail: 'Mail ITO',
  safety: 'Stuur in je eerste bericht geen medische verslagen, foto’s, identiteitsdocumenten of betaalgegevens mee.',
  privacy: 'We gebruiken deze gegevens om je aanvraag te beantwoorden.', privacyLink: 'Privacybeleid',
  step: 'Stap {step} van {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Vraag het ITO',
  title: 'Heb je een vraag over je reis?',
  lede: 'Laat je gegevens achter en iemand van het ITO-team antwoordt je persoonlijk. Vrijblijvend en zonder geautomatiseerde verkooptelefoontjes.',
  points: ['Elke aanvraag wordt door een mens gelezen', 'Antwoord per e-mail, WhatsApp, telefoon of videogesprek', 'Onafhankelijke planning: jij betaalt ons, niet de aanbieders'],
  trip: 'Planning van een privéreis', other: 'Algemene vraag',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turkije: reisgidsen en planning van privéreizen | Itinerary of Türkiye',
    description: 'Ontdek de bestemmingen van Turkije, lees praktische gidsen over reizen en medisch toerisme, of plan je privéreis met het onafhankelijke team van ITO.',
  },
  skip: 'Naar de inhoud', eyebrow: 'Jouw onafhankelijke gids voor Turkije',
  title: 'Ontdek Turkije. Goed voorbereid.',
  intro: 'Vergelijk bestemmingen, lees praktische gidsen of plan je privéreis met ITO.',
  photoAlt: 'De skyline van Istanbul met minaretten onder een oranje avondhemel', caption: 'Istanbul bij zonsondergang',
  browse: 'Vertel ons over je reis', browseHref: '#contact',
  moreGuides: 'Gidsen en artikelen',
  essentialsTitle: 'Goed om te weten voor vertrek',
  essentials: [
    { label: 'Visum en inreis', description: 'Wat je paspoort vereist', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Van luchthaven naar hotel', description: 'Vervoer vanaf de luchthavens van Istanbul', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Reisbudget', description: 'Een voorbeeld van reiskosten', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Waar verblijven', description: 'De juiste buurt kiezen', href: '/blog?q=where+to+stay', english: true },
    { label: 'Simkaart en internet', description: 'Verbonden zodra je landt', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Dringende hulp', description: 'Noodnummer en officiële instanties', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Wat voor reis heb je in gedachten?', planningIntro: 'Bij de planning van een privéreis leggen we de omvang van het werk en de servicekosten vooraf schriftelijk vast. Kosten van andere aanbieders staan er apart bij.',
  tourismTitle: 'Privéreizen', tourismCopy: 'Een route rond jouw interesses, je tijd en je tempo. We bespreken welke hulp je wilt bij verblijf, gidsen en transfers.', tourismAction: 'Bekijk hoe we privéreizen plannen',
  healthTitle: 'Gidsen over medisch toerisme', healthCopy: 'Lees hoe je de gegevens van een kliniek controleert, schriftelijke offertes vergelijkt en vragen over de nazorg thuis voorbereidt. Medische beslissingen neem je met je behandelend arts.', healthAction: 'Lees de informatiepagina',
  healthGuide: { label: 'Alle gidsen over dit onderwerp', description: 'Algemene informatie om je voor te bereiden.', href: '/blog?topic=health', english: true },
  placesTitle: 'Waar begin je?', places: [
    { label: 'Istanbul', description: 'Wijken, musea en wandelen langs de Bosporus.', href: '/destinations/istanbul', english: true },
    { label: 'Cappadocië', description: 'Valleien, rotssteden en de keuze van je verblijfplaats.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'De oude stad, de kust en antieke monumenten.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Eerst duidelijkheid. Dan beslissen.', steps: [
    { title: 'Vertel over je plannen', copy: 'Schrijf waarom je reist, welke data kunnen en welke hulp je zoekt.' },
    { title: 'We spreken de omvang af', copy: 'We maken duidelijk wat ITO kan regelen en wat bij jou of een andere aanbieder blijft.' },
    { title: 'Schriftelijke afspraak', copy: 'Voordat betaald werk begint, bekijk je de servicekosten, wat daarbij hoort en de aparte kosten van aanbieders.' },
  ], processLink: 'Werkwijze en servicekosten', aboutTitle: 'Over ITO', aboutCopy: 'Gidsen waarmee je je zelf voorbereidt, en persoonlijke planning wanneer je ondersteuning wilt.', aboutLink: 'Maak kennis met ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Wat wil je plannen?', contactCopy: 'Vraag de planning van een privéreis aan of stel een algemene vraag.', contactNote: 'Stuur in je eerste aanvraag geen gezondheidsgegevens, medische documenten, identiteitsdocumenten of betaalgegevens mee.',
  privateInterest: 'Planning van een privéreis', otherInterest: 'Algemene vraag', footerLabel: 'Informatie over ITO',
  footerLinks: [
    { label: 'Privacy', href: '/privacy', english: true },
    { label: 'Voorwaarden', href: '/terms', english: true },
    { label: 'Bedrijfsgegevens', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/nl', homeLabel: 'ITO. Itinerary of Türkiye, startpagina', navLabel: 'Voettekst', legalLabel: 'Juridisch',
  groups: [
    { title: 'Ontdek Turkije', links: [{ label: 'The ITO List', href: '/nl/the-ito-list' }, { label: 'Gidsen en artikelen (Engels)', href: '/blog' }, { label: 'Alle bestemmingen (Engels)', href: '/all-turkiye-destinations' }] },
    { title: 'Plannen met ITO', links: [{ label: 'Diensten', href: '/nl/services' }, { label: 'Contact', href: '/nl#contact' }] },
    { title: 'Over ITO', links: [{ label: 'Over ons (Engels)', href: '/about' }] },
  ],
  legal: [
    { label: 'Privacy (Engels)', href: '/privacy', hrefLang: 'en' },
    { label: 'Voorwaarden (Engels)', href: '/terms', hrefLang: 'en' },
    { label: 'Bedrijfsgegevens (Engels)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Diensten: planning van privéreizen door Turkije | Itinerary of Türkiye',
    description: 'Planning van privéreizen door Turkije rond jouw interesses en data, en praktische gidsen voor de voorbereiding van je reis of medische reis.',
  },
  eyebrow: 'Wat we doen',
  title: ['Onze', 'diensten.'],
  lede: 'Persoonlijke planning van privéreizen en praktische gidsen waarmee je je bezoek aan Turkije voorbereidt.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Boten in de haven van de oude stad Kaleiçi in Antalya', caption: 'Haven van Kaleiçi, Antalya' },
  services: [
    {
      title: 'Planning van privéreizen',
      text: 'We stellen een privéroute samen rond jouw interesses en data. Hoeveel hulp je krijgt bij verblijf, gidsen en transfers en het vaste honorarium voor het serviceniveau dat je kiest, leggen we schriftelijk vast voordat betaald werk begint.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Boten in een baai bij Kaş aan de Lycische kust', caption: 'Kaş, Lycische kust' },
      href: '/nl#contact',
      action: 'Vraag een reisplanning aan',
      linksLabel: 'Gerelateerde artikelen (Engels)',
      links: [
        { label: 'Route voor zeven dagen', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Cappadocië en de ballonnen', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'De Turkse Rivièra', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Istanbul voor de eerste keer', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Visum en inreis', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Gidsen over medisch toerisme',
      text: 'Algemene informatie over de voorbereiding van een medische reis: wat je van een kliniek kunt controleren en welke vragen je vooraf met je eigen arts bespreekt. Wij geven geen medisch advies.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Lege behandelkamer met een wit-blauwe behandeltafel', caption: 'Illustratie: behandelkamer' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Lees de gidsen (Engels)',
      linksLabel: 'Gerelateerde artikelen',
      links: [{ label: 'Alle artikelen over dit onderwerp (Engels)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Vertel ons', 'over je reis.'], text: 'Vertel welke privéreis je voor ogen hebt en welke hulp je bij de planning wilt.', href: '/nl#contact', action: 'Aanvraag sturen' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: klinieken, hotels, restaurants en transfers in Turkije', description: 'Haartransplantatie- en tandartsklinieken, hotels, restaurants en transferbedrijven in Turkije, gecontroleerd aan de hand van gepubliceerde vragen. Bij elke bewering staat wie haar doet.' },
  eyebrow: 'Een gids op basis van openbare informatie',
  lede: 'Plekken in Turkije die we aan de hand van dezelfde gepubliceerde vragen hebben gecontroleerd. We krijgen van geen enkele plek geld. Elk profiel laat zien wat een onafhankelijke bron zegt, wat de plek over zichzelf zegt en wat we nog niet weten.',
  stats: { examined: 'Plekken bekeken', published: 'Profielen gepubliceerd', leftOut: 'Niet opgenomen' },
  note: 'Laatst bijgewerkt op {date}. De volgorde is alfabetisch. Het is geen ranglijst, en niets op deze pagina is medisch advies.',
  tiers: {
    list: { label: 'Op The ITO List', meaning: 'Elke toelatingsvraag is bevestigd door een bron die we kunnen noemen.' },
    reviewed: { label: 'Beoordeeld', meaning: 'We hebben de openbare gegevens gelezen. Ten minste één toelatingsvraag staat nog open.' },
  },
  categories: {
    hair: { label: 'Haartransplantatie', lede: 'Chirurgen en klinieken in Istanbul, gecontroleerd aan de hand van vijf vragen.' },
    dental: { label: 'Tandheelkunde', lede: 'Tandartsklinieken, gecontroleerd aan de hand van dezelfde vijf vragen.' },
    hotel: { label: 'Hotels', lede: 'Verblijven die al door een onafhankelijke selectie zijn uitgelicht.' },
    restaurant: { label: 'Restaurants', lede: 'Restaurants uit een onafhankelijke gids, met de controle of de bewoners er zelf ook eten.' },
    transfer: { label: 'VIP-transfers', lede: 'Transferbedrijven, gecontroleerd op vergunningen en een vaste schriftelijke prijs.' },
  },
  profiles: 'De profielen zijn in het Engels geschreven.',
  leftOut: { title: 'Wie we niet hebben opgenomen', text: 'Plekken die we niet opnemen, noemen we niet bij naam. De reden en het aantal publiceren we op de Engelse pagina.' },
  cta: { title: ['Wil je dat we een plek', 'voor je controleren?'], text: 'Laat ons weten welke kliniek, welk hotel of welk bedrijf je overweegt en wat je wilt weten.', href: '/nl#contact', action: 'Aanvraag versturen' },
  byline: 'Onderzoek door de redactie van ITO. ITO ontvangt geen betaling van de plekken op deze pagina.',
};
