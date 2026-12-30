// Romanian text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Romania and Moldova with "tu".
// Not translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Planifică vizita', language: 'Limbă', navigation: 'Navigare principală', open: 'Deschide meniul', close: 'Închide meniul', menu: 'Drumul tău spre Turcia', search: 'Caută în ghiduri', guideTopics: 'Teme din blog și ghiduri', help: 'Ajutor urgent',
  contactHref: '/ro#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Călătorii private', href: '/ro/services',
      description: 'O călătorie construită după interesele tale, datele tale și ritmul care îți place.',
      overview: 'Cum planificăm călătoriile private',
      links: [
        { label: 'Descoperă destinațiile', href: '/all-turkiye-destinations' },
        { label: 'Cultură, bucătărie și experiențe', href: '/blog?topic=experiences' },
        { label: 'Înainte de plecare', href: '/blog?topic=planning' },
        { label: 'Când să mergi', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Turism medical', href: '/services/medical-tourism',
      description: 'Află ce opțiuni ai, pregătește-ți întrebările și organizează călătoria în jurul tratamentului.',
      overview: 'Citește ghidurile',
      links: [
        { label: 'Cum verifici clinica și medicul', href: '/blog?topic=health&focus=verification' },
        { label: 'Costuri și oferte scrise', href: '/blog?topic=health&focus=costs' },
        { label: 'Recuperare și organizarea călătoriei', href: '/blog?topic=health&focus=recovery' },
        { label: 'Drepturile pacientului și confidențialitate', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Destinații', href: '/all-turkiye-destinations',
      description: 'Găsește Turcia care ți se potrivește: de la câteva zile în oraș la o coastă liniștită.',
      overview: 'Toate destinațiile',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Cappadocia', href: '/destinations/cappadocia' },
        { label: 'Efes', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Compară destinațiile', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog și ghiduri', href: '/blog',
      description: 'Răspunsuri practice la întrebările care apar înainte de plecare.',
      overview: 'Toate articolele',
      links: [
        { label: 'Caută în ghiduri', href: '/blog#guide-search' },
        { label: 'Turism medical', href: '/blog?topic=health' },
        { label: 'Destinații și itinerarii', href: '/blog?topic=destinations' },
        { label: 'Cazare și experiențe', href: '/blog?topic=experiences' },
        { label: 'Înainte de plecare', href: '/blog?topic=planning' },
        { label: 'Sezoane și evenimente', href: '/blog?topic=seasons' },
        { label: 'Afaceri și viață în Turcia', href: '/blog?topic=business' },
        { label: 'Ajutor urgent', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Despre ITO', href: '/about',
      description: 'Cunoaște ITO, felul în care lucrăm și principiile noastre editoriale.',
      overview: 'Cunoaște-ne',
      links: [
        { label: 'Cum lucrăm și tariful serviciului', href: '/how-we-work' },
        { label: 'Criterii de verificare a furnizorilor', href: '/standard' },
        { label: 'Politica editorială', href: '/editorial-policy' },
        { label: 'Datele companiei', href: '/legal-notice' },
        { label: 'Contactează ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Ce te aduce în Turcia?', 'La ce fel de călătorie te gândești?', 'Cum te putem contacta?'],
  interest: 'Motivul solicitării', interestPlaceholder: 'Alege un motiv',
  interests: ['Planificarea unei călătorii private', 'Întrebare generală'],
  unavailable: 'Pentru acest serviciu nu primim deocamdată solicitări online.',
  timeline: 'Când ai vrea să călătorești?', timelinePlaceholder: 'Alege o perioadă aproximativă',
  timelines: ['În următoarele 2 săptămâni', 'Peste 2–4 săptămâni', 'Peste 1–2 luni', 'Peste 2–3 luni', 'Peste 3–6 luni', 'Peste mai mult de 6 luni', 'Nu m-am hotărât încă'],
  optional: 'Opțional',
  tripLabels: { groupSize: 'Numărul de călători', destination: 'Locurile la care te gândești', support: 'Cu ce ai nevoie de ajutor?' },
  destinations: ['Istanbul', 'Cappadocia', 'Coasta Mării Egee', 'Coasta Mediteranei', 'Mai multe regiuni', 'Altă regiune', 'Nu m-am hotărât încă'],
  support: ['Itinerariu', 'Variante de cazare', 'Variante de transport', 'Planificarea întregii călătorii'],
  styles: ['Cultură și viață urbană', 'Bucătărie și experiențe locale', 'Coastă și călătorie fără grabă', 'Călătorie cu familia'],
  stylesLabel: 'Ce ai vrea să descoperi?',
  tripNote: 'Ce contează cel mai mult pentru tine în această călătorie?',
  samples: {
    'istanbul-3-days': 'Pornind de la itinerariul de trei zile în Istanbul',
    'istanbul-food-days': 'Zile gastronomice în Istanbul',
    'kas-3-days': 'Trei zile liniștite în Kaș',
    'turkiye-5-days': 'Cinci zile între Istanbul și Cappadocia',
    'istanbul-car-free-family': 'Istanbul cu copiii, fără mașină',
  },
  removeSample: 'Elimină exemplul',
  questionTitle: 'Ce ai vrea să întrebi?',
  question: 'Întrebarea ta',
  questionHelp: `Cel mult ${QUESTION_LIMIT} de caractere. Nu include informații despre sănătate, numere de documente sau date de plată.`,
  name: 'Numele tău', namePlaceholder: 'Nume și prenume', country: 'Țara', countryPlaceholder: 'România, Republica Moldova…',
  contact: 'Modalitatea de contact preferată', contactPlaceholder: 'Alege o modalitate',
  contacts: ['E-mail', 'WhatsApp', 'Apel telefonic', 'Apel video'],
  email: 'Adresa de e-mail', phone: 'Număr de telefon', phoneHelp: 'Scrie numărul cu prefixul țării, de exemplu +40 712 345 678.',
  back: 'Înapoi', next: 'Continuă →', send: 'Trimite solicitarea', sending: 'Se trimite…', retry: 'Încearcă din nou',
  errors: { select: 'Alege una dintre opțiuni.', required: 'Acest câmp este obligatoriu.', email: 'Scrie o adresă de e-mail validă.', phone: 'Scrie un număr de telefon valid, cu + și prefixul țării.', question: 'Scrie un mesaj scurt, în text simplu.' },
  failure: 'Nu am putut confirma primirea. Datele tale au rămas în formular. Poți încerca din nou sau poți scrie direct echipei ITO.',
  successTitle: 'Mulțumim. Am înregistrat solicitarea ta.',
  successTrip: 'Echipa ITO va citi solicitarea și te va contacta pentru a discuta traseul și ajutorul de care ai nevoie la planificare.',
  successQuestion: 'Echipa ITO va citi întrebarea ta.',
  successChannels: ['Îți vom răspunde prin e-mail.', 'Îți vom scrie pe WhatsApp.', 'Te vom suna la numărul indicat.', 'Îți vom scrie pe e-mail pentru a stabili un apel video.'],
  whatsapp: 'Scrie-ne pe WhatsApp', directEmail: 'Scrie-i echipei ITO pe e-mail',
  safety: 'În primul mesaj nu trimite documente medicale, fotografii, acte de identitate sau date de plată.',
  privacy: 'Folosim aceste date pentru a răspunde solicitării tale.', privacyLink: 'Politica de confidențialitate',
  step: 'Pasul {step} din {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Întreabă ITO',
  title: 'Ai o întrebare despre călătoria ta?',
  lede: 'Lasă-ne datele tale și un membru al echipei ITO îți va răspunde personal. Fără obligații și fără apeluri comerciale automate.',
  points: ['Fiecare solicitare este citită de un om', 'Răspundem prin e-mail, WhatsApp, telefon sau apel video', 'Planificare independentă: ne plătești tu, nu furnizorii'],
  trip: 'Planificarea unei călătorii private', other: 'Întrebare generală',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turcia: ghiduri de călătorie și planificare de călătorii private | Itinerary of Türkiye',
    description: 'Descoperă destinațiile Turciei, citește ghiduri practice de călătorie și de turism medical sau planifică-ți călătoria privată cu echipa independentă ITO.',
  },
  skip: 'Sari la conținut', eyebrow: 'Ghidul tău independent pentru Turcia',
  title: 'Descoperă Turcia cu totul pus la punct.',
  intro: 'Compară destinații, citește ghiduri practice sau planifică-ți călătoria privată cu ITO.',
  photoAlt: 'Silueta Istanbulului cu minaretele unei moschei sub un cer portocaliu la apus', caption: 'Istanbul la apus',
  browse: 'Povestește-ne despre călătoria ta', browseHref: '#contact',
  moreGuides: 'Ghiduri și articole',
  essentialsTitle: 'Ce e bine să știi înainte de plecare',
  essentials: [
    { label: 'Viză și intrare', description: 'Ce se cere pentru pașaportul tău', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'De la aeroport la hotel', description: 'Transferul de la aeroporturile din Istanbul', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Bugetul călătoriei', description: 'Un exemplu de cheltuieli', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Unde te cazezi', description: 'Cum alegi zona potrivită', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM și internet', description: 'Conexiune de la sosire', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Ajutor urgent', description: 'Numărul de urgență și instituții oficiale', href: '/urgent-help', english: true },
  ],
  planningTitle: 'La ce fel de călătorie te gândești?', planningIntro: 'La călătoriile private stabilim în scris, înainte de a începe, ce cuprinde munca noastră și tariful serviciului. Costurile altor furnizori sunt indicate separat.',
  tourismTitle: 'Călătorii private', tourismCopy: 'Un traseu după interesele, timpul și ritmul tău. Vedem împreună de ce ajutor ai nevoie la cazare, ghizi și transferuri.', tourismAction: 'Cum planificăm călătoriile private',
  healthTitle: 'Ghiduri de turism medical', healthCopy: 'Citește cum verifici datele unei clinici, cum compari ofertele scrise și ce întrebări să pregătești despre controalele de după întoarcere. Deciziile medicale se iau împreună cu medicul tău.', healthAction: 'Citește pagina informativă',
  healthGuide: { label: 'Toate ghidurile pe această temă', description: 'Informații generale care te ajută să te pregătești.', href: '/blog?topic=health', english: true },
  placesTitle: 'De unde începi?', places: [
    { label: 'Istanbul', description: 'Cartiere, muzee și plimbări pe malul Bosforului.', href: '/destinations/istanbul', english: true },
    { label: 'Cappadocia', description: 'Văi, orașe săpate în stâncă și zone de cazare.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'Orașul vechi, coasta și siturile antice.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Mai întâi claritate. Apoi decizia.', steps: [
    { title: 'Spune-ne planurile tale', copy: 'Scrie scopul călătoriei, datele posibile și ajutorul pe care îl cauți.' },
    { title: 'Stabilim ce cuprinde', copy: 'Lămurim de ce se poate ocupa ITO și ce rămâne în grija ta sau a altui furnizor.' },
    { title: 'Acord scris', copy: 'Înainte de orice muncă plătită vezi tariful serviciului, ce include și costurile separate ale furnizorilor.' },
  ], processLink: 'Cum lucrăm și tariful serviciului', aboutTitle: 'Despre ITO', aboutCopy: 'Ghiduri pentru când te pregătești singur și planificare personală când vrei pe cineva alături.', aboutLink: 'Cunoaște ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Ce vrei să planifici?', contactCopy: 'Cere planificarea unei călătorii private sau pune o întrebare generală.', contactNote: 'În prima solicitare nu trimite informații despre sănătate, documente medicale, acte de identitate sau date de plată.',
  privateInterest: 'Planificarea unei călătorii private', otherInterest: 'Întrebare generală', footerLabel: 'Informații despre ITO',
  footerLinks: [
    { label: 'Confidențialitate', href: '/privacy', english: true },
    { label: 'Termeni', href: '/terms', english: true },
    { label: 'Datele companiei', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/ro', homeLabel: 'ITO. Itinerary of Türkiye, pagina principală', navLabel: 'Linkuri din subsol', legalLabel: 'Informații juridice',
  groups: [
    { title: 'Descoperă Turcia', links: [{ label: 'The ITO List', href: '/ro/the-ito-list' }, { label: 'Ghiduri și articole (în engleză)', href: '/blog' }, { label: 'Toate destinațiile (în engleză)', href: '/all-turkiye-destinations' }] },
    { title: 'Planifică împreună cu ITO', links: [{ label: 'Servicii', href: '/ro/services' }, { label: 'Contact', href: '/ro#contact' }] },
    { title: 'Despre ITO', links: [{ label: 'Cine suntem (în engleză)', href: '/about' }] },
  ],
  legal: [
    { label: 'Confidențialitate (în engleză)', href: '/privacy', hrefLang: 'en' },
    { label: 'Termeni (în engleză)', href: '/terms', hrefLang: 'en' },
    { label: 'Datele companiei (în engleză)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Servicii: planificarea călătoriilor private în Turcia | Itinerary of Türkiye',
    description: 'Planificarea călătoriilor private în Turcia după interesele și datele tale, plus ghiduri practice pentru pregătirea călătoriei sau a unei călătorii medicale.',
  },
  eyebrow: 'Ce facem',
  title: ['', 'Serviciile noastre.'],
  lede: 'Planificare personală pentru călătorii private și ghiduri practice care te ajută să îți pregătești vizita în Turcia.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Bărci în portul orașului vechi Kaleiçi din Antalya', caption: 'Portul Kaleiçi, Antalya' },
  services: [
    {
      title: 'Planificarea călătoriilor private',
      text: 'Construim un traseu privat după interesele și datele tale. Ce cuprinde ajutorul la cazare, ghizi și transferuri, precum și onorariul fix pentru nivelul de serviciu ales, se stabilesc în scris înainte de orice muncă plătită.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Bărci într-un golf de lângă Kaș, pe coasta Liciei', caption: 'Kaș, coasta Liciei' },
      href: '/ro#contact',
      action: 'Cere planificarea călătoriei',
      linksLabel: 'Articole pe aceeași temă (în engleză)',
      links: [
        { label: 'Itinerariu de șapte zile', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Cappadocia și baloanele', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Riviera turcească', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Istanbul pentru prima dată', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Viză și intrare', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Ghiduri de turism medical',
      text: 'Informații generale pentru pregătirea unei călătorii medicale: ce se poate verifica despre o clinică și ce întrebări e bine să discuți înainte cu medicul tău. Nu oferim consultanță medicală.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Sală de tratament goală, cu un pat alb și albastru', caption: 'Imagine ilustrativă: sală de tratament' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Citește ghidurile (în engleză)',
      linksLabel: 'Articole pe aceeași temă',
      links: [{ label: 'Toate articolele pe această temă (în engleză)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Povestește-ne', 'despre călătoria ta.'], text: 'Spune-ne la ce călătorie privată te gândești și de ce ajutor ai nevoie la planificare.', href: '/ro#contact', action: 'Trimite solicitarea' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: clinici, hoteluri, restaurante și transferuri în Turcia', description: 'Clinici de transplant de păr și stomatologice, hoteluri, restaurante și firme de transfer din Turcia, verificate după întrebări publicate. La fiecare informație se vede cine o afirmă.' },
  eyebrow: 'Un ghid realizat din informații publice',
  lede: 'Locuri din Turcia pe care le-am verificat după aceleași întrebări publicate. Nu primim bani de la niciunul dintre ele. Fiecare profil arată ce spune o sursă independentă, ce spune locul despre sine și ce nu știm încă.',
  stats: { examined: 'Locuri examinate', published: 'Profiluri publicate', leftOut: 'Lăsate deoparte' },
  note: 'Ultima actualizare: {date}. Ordinea este alfabetică. Nu este un clasament și nimic de aici nu reprezintă un sfat medical.',
  tiers: {
    list: { label: 'În The ITO List', meaning: 'Fiecare întrebare de admitere a fost confirmată dintr-o sursă pe care o putem cita.' },
    reviewed: { label: 'Analizat', meaning: 'Am citit informațiile publice. Cel puțin o întrebare de admitere este încă deschisă.' },
  },
  categories: {
    hair: { label: 'Transplant de păr', lede: 'Chirurgi și clinici din Istanbul, verificați după cinci întrebări.' },
    dental: { label: 'Stomatologie', lede: 'Clinici stomatologice, verificate după aceleași cinci întrebări.' },
    hotel: { label: 'Hoteluri', lede: 'Locuri de cazare pe care o selecție independentă le-a remarcat deja.' },
    restaurant: { label: 'Restaurante', lede: 'Restaurante dintr-un ghid independent, la care am verificat și dacă localnicii mănâncă acolo.' },
    transfer: { label: 'Transferuri VIP', lede: 'Firme de transfer, verificate pentru autorizații și preț fix în scris.' },
  },
  profiles: 'Profilurile sunt scrise în engleză.',
  leftOut: { title: 'Pe cine am lăsat deoparte', text: 'Nu numim locurile pe care le lăsăm deoparte. Motivul și numărul le publicăm pe pagina în engleză.' },
  cta: { title: ['Vrei să verificăm', 'un loc pentru tine?'], text: 'Scrie-ne la ce clinică, hotel sau firmă te gândești și ce vrei să afli.', href: '/ro#contact', action: 'Trimite solicitarea' },
  byline: 'Documentare realizată de echipa editorială ITO. ITO nu primește bani de la niciun loc de pe această pagină.',
};
