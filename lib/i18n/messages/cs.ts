// Czech text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Czechia, in the polite vy form.
// Not translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Naplánovat cestu', language: 'Jazyk', navigation: 'Hlavní nabídka', open: 'Otevřít nabídku', close: 'Zavřít nabídku', menu: 'Vaše cesta do Turecka', search: 'Hledat v průvodcích', guideTopics: 'Témata blogu a průvodců', help: 'Naléhavá pomoc',
  contactHref: '/cs#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Soukromé cesty', href: '/cs/services',
      description: 'Cesta postavená na vašich zájmech, termínech a tempu, které vám vyhovuje.',
      overview: 'Jak plánujeme soukromé cesty',
      links: [
        { label: 'Objevte destinace', href: '/all-turkiye-destinations' },
        { label: 'Kultura, jídlo a zážitky', href: '/blog?topic=experiences' },
        { label: 'Před cestou', href: '/blog?topic=planning' },
        { label: 'Kdy jet', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Cesty za léčbou', href: '/services/medical-tourism',
      description: 'Seznamte se s možnostmi, připravte si otázky a uspořádejte cestu kolem zákroku.',
      overview: 'Přečíst průvodce',
      links: [
        { label: 'Jak si ověřit kliniku a lékaře', href: '/blog?topic=health&focus=verification' },
        { label: 'Ceny a písemné nabídky', href: '/blog?topic=health&focus=costs' },
        { label: 'Rekonvalescence a organizace cesty', href: '/blog?topic=health&focus=recovery' },
        { label: 'Práva pacienta a soukromí', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Destinace', href: '/all-turkiye-destinations',
      description: 'Najděte své Turecko: od pár dní ve městě po klidné pobřeží.',
      overview: 'Všechny destinace',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Kappadokie', href: '/destinations/cappadocia' },
        { label: 'Efes', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Porovnat destinace', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Průvodci', href: '/blog',
      description: 'Praktické odpovědi na otázky, které se vynoří před odjezdem.',
      overview: 'Všechny články',
      links: [
        { label: 'Hledat v průvodcích', href: '/blog#guide-search' },
        { label: 'Cesty za léčbou', href: '/blog?topic=health' },
        { label: 'Destinace a itineráře', href: '/blog?topic=destinations' },
        { label: 'Ubytování a zážitky', href: '/blog?topic=experiences' },
        { label: 'Před cestou', href: '/blog?topic=planning' },
        { label: 'Roční období a akce', href: '/blog?topic=seasons' },
        { label: 'Podnikání a život v Turecku', href: '/blog?topic=business' },
        { label: 'Naléhavá pomoc', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'O ITO', href: '/about',
      description: 'Poznejte ITO, náš způsob práce a redakční zásady.',
      overview: 'Poznejte nás',
      links: [
        { label: 'Jak pracujeme a kolik služba stojí', href: '/how-we-work' },
        { label: 'Jak prověřujeme poskytovatele', href: '/standard' },
        { label: 'Redakční zásady', href: '/editorial-policy' },
        { label: 'Údaje o společnosti', href: '/legal-notice' },
        { label: 'Napište ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Co vás vede do Turecka?', 'Jakou cestu máte na mysli?', 'Jak se vám máme ozvat?'],
  interest: 'Důvod poptávky', interestPlaceholder: 'Vyberte důvod',
  interests: ['Plánování soukromé cesty', 'Obecný dotaz'],
  unavailable: 'Pro tuto službu teď online poptávky nepřijímáme.',
  timeline: 'Kdy chcete vyrazit?', timelinePlaceholder: 'Vyberte přibližný termín',
  timelines: ['Do 2 týdnů', 'Za 2 až 4 týdny', 'Za 1 až 2 měsíce', 'Za 2 až 3 měsíce', 'Za 3 až 6 měsíců', 'Za více než 6 měsíců', 'Zatím není rozhodnuto'],
  optional: 'Nepovinné',
  tripLabels: { groupSize: 'Počet cestujících', destination: 'Místa, o kterých uvažujete', support: 'S čím potřebujete pomoct?' },
  destinations: ['Istanbul', 'Kappadokie', 'Egejské pobřeží', 'Středomořské pobřeží', 'Více regionů', 'Jiný region', 'Zatím není rozhodnuto'],
  support: ['Itinerář', 'Výběr ubytování', 'Výběr dopravy', 'Naplánovat celou cestu'],
  styles: ['Kultura a život města', 'Jídlo a místní zážitky', 'Pobřeží a pomalé cestování', 'Rodinná cesta'],
  stylesLabel: 'Co chcete objevit?',
  tripNote: 'Na čem vám při této cestě záleží nejvíc?',
  samples: {
    'istanbul-3-days': 'Podle třídenního itineráře Istanbulu',
    'istanbul-food-days': 'Dny jídla v Istanbulu',
    'kas-3-days': 'Tři klidné dny v Kaşi',
    'turkiye-5-days': 'Pět dní v Istanbulu a Kappadokii',
    'istanbul-car-free-family': 'Istanbul s dětmi, bez auta',
  },
  removeSample: 'Odebrat příklad',
  questionTitle: 'Na co se chcete zeptat?',
  question: 'Váš dotaz',
  questionHelp: `Nejvýše ${QUESTION_LIMIT} znaků. Neuvádějte údaje o zdraví, čísla dokladů ani platební údaje.`,
  name: 'Vaše jméno', namePlaceholder: 'Jméno a příjmení', country: 'Země', countryPlaceholder: 'Česko, Slovensko…',
  contact: 'Jak se vám máme ozvat?', contactPlaceholder: 'Vyberte způsob',
  contacts: ['E-mail', 'WhatsApp', 'Telefonát', 'Videohovor'],
  email: 'E-mailová adresa', phone: 'Telefonní číslo', phoneHelp: 'Napište číslo s mezinárodní předvolbou, například +420 601 123 456.',
  back: 'Zpět', next: 'Pokračovat →', send: 'Odeslat poptávku', sending: 'Odesíláme…', retry: 'Zkusit znovu',
  errors: { select: 'Vyberte jednu z možností.', required: 'Toto pole je povinné.', email: 'Zadejte platnou e-mailovou adresu.', phone: 'Zadejte platné telefonní číslo se znakem + a mezinárodní předvolbou.', question: 'Napište krátkou zprávu prostým textem.' },
  failure: 'Nepodařilo se nám potvrdit, že poptávka dorazila. Vaše údaje zůstaly ve formuláři. Zkuste to znovu, nebo napište přímo ITO.',
  successTitle: 'Děkujeme. Vaši poptávku jsme přijali.',
  successTrip: 'Tým ITO si poptávku přečte a ozve se vám, abychom probrali itinerář a to, s čím při plánování potřebujete pomoct.',
  successQuestion: 'Tým ITO si váš dotaz přečte.',
  successChannels: ['Odpovíme vám e-mailem.', 'Napíšeme vám na WhatsApp.', 'Zavoláme vám na číslo, které jste uvedli.', 'Napíšeme vám e-mail a domluvíme videohovor.'],
  whatsapp: 'Napište nám na WhatsApp', directEmail: 'Napište ITO e-mail',
  safety: 'V první zprávě neposílejte lékařské zprávy, fotografie, doklady totožnosti ani platební údaje.',
  privacy: 'Tyto údaje použijeme k odpovědi na vaši poptávku.', privacyLink: 'Zásady ochrany soukromí',
  step: 'Krok {step} z {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Zeptejte se ITO',
  title: 'Máte otázku ke své cestě?',
  lede: 'Nechte nám kontakt a někdo z týmu ITO vám odpoví osobně. Bez závazků a bez automatických prodejních telefonátů.',
  points: ['Každou poptávku čte člověk', 'Odpovídáme e-mailem, přes WhatsApp, telefonicky nebo videohovorem', 'Nezávislé plánování: platíte nám vy, ne poskytovatelé'],
  trip: 'Plánování soukromé cesty', other: 'Obecný dotaz',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turecko: cestovní průvodci a plánování soukromých cest | Itinerary of Türkiye',
    description: 'Objevte destinace v Turecku, přečtěte si praktické průvodce cestováním a cestami za léčbou, nebo si soukromou cestu naplánujte s nezávislým týmem ITO.',
  },
  skip: 'Přejít k obsahu', eyebrow: 'Váš nezávislý průvodce Tureckem',
  title: 'Objevte Turecko a mějte od začátku jasno.',
  intro: 'Porovnejte destinace, přečtěte si praktické průvodce, nebo si soukromou cestu naplánujte s ITO.',
  photoAlt: 'Panorama Istanbulu s minarety mešity pod oranžovým nebem při západu slunce', caption: 'Istanbul při západu slunce',
  browse: 'Napište nám o své cestě', browseHref: '#contact',
  moreGuides: 'Průvodci a články',
  essentialsTitle: 'Co je dobré vědět před odjezdem',
  essentials: [
    { label: 'Vízum a vstup do země', description: 'Co platí pro váš pas', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Z letiště do hotelu', description: 'Spojení ze dvou istanbulských letišť', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Rozpočet cesty', description: 'Příklad, kolik cesta stojí', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Kde se ubytovat', description: 'Jak vybrat správnou čtvrť', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM karta a internet', description: 'Připojení hned po příletu', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Naléhavá pomoc', description: 'Tísňové číslo a oficiální instituce', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Jakou cestu máte na mysli?', planningIntro: 'U soukromých cest se před začátkem písemně dohodneme na rozsahu práce a ceně služby. Náklady ostatních poskytovatelů uvádíme zvlášť.',
  tourismTitle: 'Soukromé cesty', tourismCopy: 'Trasa postavená na zájmech, čase a tempu. Společně projdeme, s čím potřebujete pomoct u ubytování, průvodců a transferů.', tourismAction: 'Jak plánujeme soukromé cesty',
  healthTitle: 'Průvodci cestami za léčbou', healthCopy: 'Přečtěte si, jak ověřit údaje o klinice, porovnat písemné nabídky a připravit si otázky ke kontrolám po návratu. Rozhodnutí o léčbě děláte se svým lékařem.', healthAction: 'Přečíst informační stránku',
  healthGuide: { label: 'Všichni průvodci k tématu', description: 'Obecné informace, které vám pomohou s přípravou.', href: '/blog?topic=health', english: true },
  placesTitle: 'Kde začít?', places: [
    { label: 'Istanbul', description: 'Čtvrti, muzea a procházky podél Bosporu.', href: '/destinations/istanbul', english: true },
    { label: 'Kappadokie', description: 'Údolí, města vytesaná do skály a kde se ubytovat.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'Staré město, pobřeží a antické památky.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Nejdřív jasno. Potom rozhodnutí.', steps: [
    { title: 'Napište nám o svých plánech', copy: 'Uveďte důvod cesty, možné termíny a pomoc, kterou hledáte.' },
    { title: 'Vymezíme rozsah', copy: 'Ujasníme si, o co se může postarat ITO a co zůstává na vás nebo na jiném poskytovateli.' },
    { title: 'Písemná dohoda', copy: 'Před jakoukoli placenou prací si můžete přečíst, kolik služba stojí, co zahrnuje a jaké náklady poskytovatelů se platí zvlášť.' },
  ], processLink: 'Jak pracujeme a kolik služba stojí', aboutTitle: 'O ITO', aboutCopy: 'Průvodci pro ty, kdo se připravují sami, a osobní plánování, když chcete mít někoho po ruce.', aboutLink: 'Poznejte ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Co chcete naplánovat?', contactCopy: 'Požádejte o plánování soukromé cesty, nebo položte obecný dotaz.', contactNote: 'V první poptávce neposílejte údaje o zdraví, lékařské dokumenty, doklady totožnosti ani platební údaje.',
  privateInterest: 'Plánování soukromé cesty', otherInterest: 'Obecný dotaz', footerLabel: 'O ITO',
  footerLinks: [
    { label: 'Soukromí', href: '/privacy', english: true },
    { label: 'Podmínky', href: '/terms', english: true },
    { label: 'Údaje o společnosti', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/cs', homeLabel: 'ITO. Itinerary of Türkiye, úvodní stránka', navLabel: 'Odkazy v zápatí', legalLabel: 'Právní informace',
  groups: [
    { title: 'Objevte Turecko', links: [{ label: 'The ITO List', href: '/cs/the-ito-list' }, { label: 'Průvodci a články (anglicky)', href: '/blog' }, { label: 'Všechny destinace (anglicky)', href: '/all-turkiye-destinations' }] },
    { title: 'Plánujte s ITO', links: [{ label: 'Služby', href: '/cs/services' }, { label: 'Kontakt', href: '/cs#contact' }] },
    { title: 'O ITO', links: [{ label: 'O nás (anglicky)', href: '/about' }] },
  ],
  legal: [
    { label: 'Soukromí (anglicky)', href: '/privacy', hrefLang: 'en' },
    { label: 'Podmínky (anglicky)', href: '/terms', hrefLang: 'en' },
    { label: 'Údaje o společnosti (anglicky)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Služby: plánování soukromých cest v Turecku | Itinerary of Türkiye',
    description: 'Plánování soukromých cest v Turecku podle vašich zájmů a termínů a praktičtí průvodci pro přípravu cesty nebo cesty za léčbou.',
  },
  eyebrow: 'Co děláme',
  title: ['Naše', 'služby.'],
  lede: 'Osobní plánování soukromých cest a praktičtí průvodci, kteří vás připraví na návštěvu Turecka.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Lodě v přístavu ve starém městě Kaleiçi v Antalyi', caption: 'Přístav Kaleiçi, Antalya' },
  services: [
    {
      title: 'Plánování soukromých cest',
      text: 'Sestavíme soukromý itinerář podle vašich zájmů a termínů. Rozsah pomoci s ubytováním, průvodci a transfery i pevný poplatek za zvolenou úroveň služby dohodneme písemně před jakoukoli placenou prací.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Lodě v zátoce u Kaşe na lýkijském pobřeží', caption: 'Kaş, lýkijské pobřeží' },
      href: '/cs#contact',
      action: 'Požádat o plánování',
      linksLabel: 'Související články (anglicky)',
      links: [
        { label: 'Itinerář na sedm dní', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Kappadokie a horkovzdušné balony', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Turecká riviéra', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Poprvé v Istanbulu', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Vízum a vstup do země', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Průvodci cestami za léčbou',
      text: 'Obecné informace pro přípravu cesty za léčbou: co se dá o klinice ověřit a na co je dobré se nejdřív zeptat vlastního lékaře. Neposkytujeme lékařské poradenství.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Prázdná ošetřovna s bílomodrým lehátkem', caption: 'Ilustrační snímek: ošetřovna' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Přečíst průvodce (anglicky)',
      linksLabel: 'Související články',
      links: [{ label: 'Všechny články k tématu (anglicky)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Napište nám', 'o své cestě.'], text: 'Napište nám, jakou soukromou cestu máte na mysli a s čím při plánování potřebujete pomoct.', href: '/cs#contact', action: 'Odeslat poptávku' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: kliniky, hotely, restaurace a transfery v Turecku', description: 'Kliniky transplantace vlasů a zubní kliniky, hotely, restaurace a transferové společnosti v Turecku, prověřené zveřejněnými otázkami. U každé informace je uvedeno, kdo ji tvrdí.' },
  eyebrow: 'Průvodce sestavený z veřejných informací',
  lede: 'Místa v Turecku, která jsme prověřili stejnými zveřejněnými otázkami. Od žádného z nich nepřijímáme platbu. Každý profil ukazuje, co říká nezávislý zdroj, co o sobě říká samo místo a co zatím nevíme.',
  stats: { examined: 'Prověřená místa', published: 'Zveřejněné profily', leftOut: 'Nezařazeno' },
  note: 'Poslední aktualizace: {date}. Pořadí je abecední. Nejde o žebříček a nic na této stránce není lékařská rada.',
  tiers: {
    list: { label: 'Na The ITO List', meaning: 'Každou vstupní otázku potvrdil zdroj, na který můžeme odkázat.' },
    reviewed: { label: 'Prověřeno', meaning: 'Přečetli jsme veřejné informace. Nejméně jedna vstupní otázka zůstává otevřená.' },
  },
  categories: {
    hair: { label: 'Transplantace vlasů', lede: 'Chirurgové a kliniky v Istanbulu, prověření pěti otázkami.' },
    dental: { label: 'Zubní péče', lede: 'Zubní kliniky, prověřené stejnými pěti otázkami.' },
    hotel: { label: 'Hotely', lede: 'Hotely, na které už upozornil nezávislý výběr.' },
    restaurant: { label: 'Restaurace', lede: 'Restaurace uvedené v nezávislém průvodci, u kterých jsme ověřili i to, zda v nich jedí místní.' },
    transfer: { label: 'VIP transfer', lede: 'Transferové společnosti, prověřené kvůli povolením a pevné písemné ceně.' },
  },
  profiles: 'Profily jsou psané anglicky.',
  leftOut: { title: 'Koho jsme nezařadili', text: 'Místa, která jsme vynechali, nejmenujeme. Důvod a počet zveřejňujeme na anglické stránce.' },
  cta: { title: ['Chcete, abychom pro vás', 'prověřili nějaké místo?'], text: 'Napište nám, o které klinice, hotelu nebo společnosti uvažujete a co chcete vědět.', href: '/cs#contact', action: 'Odeslat poptávku' },
  byline: 'Rešerše redakce ITO. ITO nepřijímá od míst na této stránce žádnou platbu.',
};
