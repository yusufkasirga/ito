// Italian text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Italy and Italian-speaking Switzerland with "tu", not
// translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Pianifica il viaggio', language: 'Lingua', navigation: 'Navigazione principale', open: 'Apri il menu', close: 'Chiudi il menu', menu: 'La tua strada per la Turchia', search: 'Cerca nelle guide', guideTopics: 'Temi del blog e delle guide', help: 'Aiuto urgente',
  contactHref: '/it#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Viaggi privati', href: '/it/services',
      description: 'Un viaggio costruito sui tuoi interessi, sulle tue date e sul ritmo che preferisci.',
      overview: 'Come pianifichiamo i viaggi privati',
      links: [
        { label: 'Scopri le destinazioni', href: '/all-turkiye-destinations' },
        { label: 'Cultura, cucina ed esperienze', href: '/blog?topic=experiences' },
        { label: 'Prima di partire', href: '/blog?topic=planning' },
        { label: 'Quando andare', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Turismo medico', href: '/services/medical-tourism',
      description: 'Conosci le opzioni, prepara le domande e organizza il viaggio intorno al trattamento.',
      overview: 'Leggi le guide',
      links: [
        { label: 'Come verificare clinica e medico', href: '/blog?topic=health&focus=verification' },
        { label: 'Costi e preventivi scritti', href: '/blog?topic=health&focus=costs' },
        { label: 'Recupero e organizzazione del viaggio', href: '/blog?topic=health&focus=recovery' },
        { label: 'Diritti del paziente e privacy', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Destinazioni', href: '/all-turkiye-destinations',
      description: 'Trova la tua Turchia: da qualche giorno in città a una costa tranquilla.',
      overview: 'Tutte le destinazioni',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Cappadocia', href: '/destinations/cappadocia' },
        { label: 'Efeso', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Confronta le destinazioni', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog e guide', href: '/blog',
      description: 'Risposte pratiche ai dubbi che nascono prima di partire.',
      overview: 'Tutti gli articoli',
      links: [
        { label: 'Cerca nelle guide', href: '/blog#guide-search' },
        { label: 'Turismo medico', href: '/blog?topic=health' },
        { label: 'Destinazioni e itinerari', href: '/blog?topic=destinations' },
        { label: 'Alloggi ed esperienze', href: '/blog?topic=experiences' },
        { label: 'Prima di partire', href: '/blog?topic=planning' },
        { label: 'Stagioni ed eventi', href: '/blog?topic=seasons' },
        { label: 'Affari e vita in Turchia', href: '/blog?topic=business' },
        { label: 'Aiuto urgente', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Chi è ITO', href: '/about',
      description: 'Conosci ITO, il nostro modo di lavorare e i nostri principi editoriali.',
      overview: 'Conoscici',
      links: [
        { label: 'Come lavoriamo e tariffe del servizio', href: '/how-we-work' },
        { label: 'Criteri di verifica dei fornitori', href: '/standard' },
        { label: 'Linea editoriale', href: '/editorial-policy' },
        { label: 'Dati della società', href: '/legal-notice' },
        { label: 'Contatta ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Che cosa ti porta in Turchia?', 'Che viaggio hai in mente?', 'Come possiamo contattarti?'],
  interest: 'Motivo della richiesta', interestPlaceholder: 'Scegli un motivo',
  interests: ['Pianificazione di un viaggio privato', 'Domanda generale'],
  unavailable: 'Per questo servizio le richieste online non sono al momento disponibili.',
  timeline: 'Quando vorresti partire?', timelinePlaceholder: 'Scegli un periodo indicativo',
  timelines: ['Entro 2 settimane', 'Tra 2 e 4 settimane', 'Tra 1 e 2 mesi', 'Tra 2 e 3 mesi', 'Tra 3 e 6 mesi', 'Tra più di 6 mesi', 'Non ho ancora deciso'],
  optional: 'Facoltativo',
  tripLabels: { groupSize: 'Numero di viaggiatori', destination: 'Luoghi che stai valutando', support: 'In che cosa ti serve aiuto?' },
  destinations: ['Istanbul', 'Cappadocia', 'Costa egea', 'Costa mediterranea', 'Più regioni', 'Un\'altra regione', 'Non ho ancora deciso'],
  support: ['Itinerario', 'Scelta dell\'alloggio', 'Scelta dei trasporti', 'Pianificare tutto il viaggio'],
  styles: ['Cultura e vita di città', 'Cucina ed esperienze locali', 'Costa e viaggio lento', 'Viaggio in famiglia'],
  stylesLabel: 'Che cosa vorresti scoprire?',
  tripNote: 'Che cosa conta di più per te in questo viaggio?',
  samples: {
    'istanbul-3-days': 'A partire dall\'itinerario di tre giorni a Istanbul',
    'istanbul-food-days': 'Giorni di cucina a Istanbul',
    'kas-3-days': 'Tre giorni tranquilli a Kaş',
    'turkiye-5-days': 'Cinque giorni tra Istanbul e la Cappadocia',
    'istanbul-car-free-family': 'Istanbul con i bambini, senza auto',
  },
  removeSample: 'Rimuovi l\'esempio',
  questionTitle: 'Che cosa vorresti chiedere?',
  question: 'La tua domanda',
  questionHelp: `Fino a ${QUESTION_LIMIT} caratteri. Non inserire informazioni sulla salute, numeri di documenti o dati di pagamento.`,
  name: 'Il tuo nome', namePlaceholder: 'Nome e cognome', country: 'Paese', countryPlaceholder: 'Italia, Svizzera…',
  contact: 'Modalità di contatto preferita', contactPlaceholder: 'Scegli una modalità',
  contacts: ['E-mail', 'WhatsApp', 'Telefonata', 'Videochiamata'],
  email: 'Indirizzo e-mail', phone: 'Numero di telefono', phoneHelp: 'Scrivi il numero con il prefisso internazionale, ad esempio +39 333 123 4567.',
  back: 'Indietro', next: 'Continua →', send: 'Invia la richiesta', sending: 'Invio in corso…', retry: 'Riprova',
  errors: { select: 'Scegli una delle opzioni.', required: 'Questo campo è obbligatorio.', email: 'Inserisci un indirizzo e-mail valido.', phone: 'Inserisci un numero di telefono valido, con + e prefisso internazionale.', question: 'Scrivi un breve messaggio in testo semplice.' },
  failure: 'Non siamo riusciti a confermare la ricezione. I tuoi dati sono ancora nel modulo. Puoi riprovare o scrivere direttamente a ITO.',
  successTitle: 'Grazie. Abbiamo registrato la tua richiesta.',
  successTrip: 'Il team di ITO leggerà la richiesta e ti contatterà per parlare dell\'itinerario e dell\'aiuto che ti serve per pianificarlo.',
  successQuestion: 'Il team di ITO leggerà la tua domanda.',
  successChannels: ['Ti risponderemo via e-mail.', 'Ti scriveremo su WhatsApp.', 'Ti chiameremo al numero che hai indicato.', 'Ti scriveremo via e-mail per fissare una videochiamata.'],
  whatsapp: 'Scrivici su WhatsApp', directEmail: 'Scrivi a ITO via e-mail',
  safety: 'Nel primo messaggio non inviare referti medici, foto, documenti d\'identità o dati di pagamento.',
  privacy: 'Usiamo questi dati per rispondere alla tua richiesta.', privacyLink: 'Informativa sulla privacy',
  step: 'Passaggio {step} di {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Chiedi a ITO',
  title: 'Hai una domanda sul tuo viaggio?',
  lede: 'Lasciaci i tuoi dati e una persona del team di ITO ti risponderà personalmente. Senza impegno e senza telefonate commerciali automatiche.',
  points: ['Ogni richiesta è letta da una persona', 'Rispondiamo via e-mail, WhatsApp, telefono o videochiamata', 'Pianificazione indipendente: ci paghi tu, non i fornitori'],
  trip: 'Pianificazione di un viaggio privato', other: 'Domanda generale',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turchia: guide di viaggio e pianificazione di viaggi privati | Itinerary of Türkiye',
    description: 'Scopri le destinazioni della Turchia, leggi guide pratiche di viaggio e di turismo medico o pianifica il tuo viaggio privato con il team indipendente di ITO.',
  },
  skip: 'Vai al contenuto', eyebrow: 'La tua guida indipendente alla Turchia',
  title: 'Scopri la Turchia, con tutto già chiaro.',
  intro: 'Confronta le destinazioni, leggi guide pratiche o pianifica il tuo viaggio privato con ITO.',
  photoAlt: 'Il profilo di Istanbul con i minareti di una moschea sotto un cielo arancione al tramonto', caption: 'Istanbul al tramonto',
  browse: 'Raccontaci il tuo viaggio', browseHref: '#contact',
  moreGuides: 'Guide e articoli',
  essentialsTitle: 'Cose utili da sapere prima di partire',
  essentials: [
    { label: 'Visto e ingresso', description: 'Che cosa serve con il tuo passaporto', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Dall\'aeroporto all\'hotel', description: 'I collegamenti dai due aeroporti di Istanbul', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Budget di viaggio', description: 'Un esempio di spesa', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Dove alloggiare', description: 'Scegliere la zona giusta', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM e internet', description: 'Connessione già all\'arrivo', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Aiuto urgente', description: 'Numero di emergenza ed enti ufficiali', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Che viaggio hai in mente?', planningIntro: 'Per i viaggi privati concordiamo per iscritto l\'ambito del lavoro e la tariffa del servizio prima di iniziare. I costi degli altri fornitori sono indicati a parte.',
  tourismTitle: 'Viaggi privati', tourismCopy: 'Un percorso costruito su interessi, tempi e ritmo. Vediamo insieme quale aiuto ti serve per alloggi, guide e trasferimenti.', tourismAction: 'Come pianifichiamo i viaggi privati',
  healthTitle: 'Guide al turismo medico', healthCopy: 'Leggi come verificare i dati di una clinica, confrontare preventivi scritti e preparare le domande sui controlli dopo il rientro. Le decisioni mediche si prendono con il tuo medico.', healthAction: 'Leggi la pagina informativa',
  healthGuide: { label: 'Tutte le guide su questo tema', description: 'Informazioni generali per prepararti.', href: '/blog?topic=health', english: true },
  placesTitle: 'Da dove cominciare?', places: [
    { label: 'Istanbul', description: 'Quartieri, musei e passeggiate sul Bosforo.', href: '/destinations/istanbul', english: true },
    { label: 'Cappadocia', description: 'Valli, città scavate nella roccia e dove alloggiare.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'Il centro storico, la costa e i siti antichi.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Prima la chiarezza. Poi la decisione.', steps: [
    { title: 'Raccontaci i tuoi piani', copy: 'Indica il motivo del viaggio, le date possibili e l\'aiuto che cerchi.' },
    { title: 'Definiamo l\'ambito', copy: 'Chiariamo di che cosa può occuparsi ITO e che cosa resta a te o a un altro fornitore.' },
    { title: 'Accordo scritto', copy: 'Prima di qualsiasi lavoro a pagamento puoi leggere la tariffa del servizio, che cosa comprende e i costi a parte dei fornitori.' },
  ], processLink: 'Come lavoriamo e tariffe del servizio', aboutTitle: 'Chi è ITO', aboutCopy: 'Guide per prepararti in autonomia e una pianificazione personale quando vuoi essere seguito.', aboutLink: 'Conosci ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Che cosa vuoi pianificare?', contactCopy: 'Chiedi la pianificazione di un viaggio privato o fai una domanda generale.', contactNote: 'Nella prima richiesta non inviare informazioni sulla salute, documenti medici, documenti d\'identità o dati di pagamento.',
  privateInterest: 'Pianificazione di un viaggio privato', otherInterest: 'Domanda generale', footerLabel: 'Informazioni su ITO',
  footerLinks: [
    { label: 'Privacy', href: '/privacy', english: true },
    { label: 'Condizioni', href: '/terms', english: true },
    { label: 'Dati della società', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/it', homeLabel: 'ITO. Itinerary of Türkiye, pagina iniziale', navLabel: 'Link a piè di pagina', legalLabel: 'Informazioni legali',
  groups: [
    { title: 'Scopri la Turchia', links: [{ label: 'The ITO List', href: '/it/the-ito-list' }, { label: 'Guide e articoli (in inglese)', href: '/blog' }, { label: 'Tutte le destinazioni (in inglese)', href: '/all-turkiye-destinations' }] },
    { title: 'Pianifica con ITO', links: [{ label: 'Servizi', href: '/it/services' }, { label: 'Contatti', href: '/it#contact' }] },
    { title: 'Chi è ITO', links: [{ label: 'Chi siamo (in inglese)', href: '/about' }] },
  ],
  legal: [
    { label: 'Privacy (in inglese)', href: '/privacy', hrefLang: 'en' },
    { label: 'Condizioni (in inglese)', href: '/terms', hrefLang: 'en' },
    { label: 'Dati della società (in inglese)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Servizi: pianificazione di viaggi privati in Turchia | Itinerary of Türkiye',
    description: 'Pianificazione di viaggi privati in Turchia secondo interessi e date, e guide pratiche per preparare il viaggio o un viaggio per cure.',
  },
  eyebrow: 'Che cosa facciamo',
  title: ['I nostri', 'servizi.'],
  lede: 'Pianificazione personale di viaggi privati e guide pratiche per preparare la tua visita in Turchia.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Barche nel porto del centro storico di Kaleiçi, ad Antalya', caption: 'Porto di Kaleiçi, Antalya' },
  services: [
    {
      title: 'Pianificazione di viaggi privati',
      text: 'Progettiamo un itinerario privato secondo i tuoi interessi e le tue date. L\'ambito dell\'aiuto per alloggi, guide e trasferimenti e il compenso fisso del livello di servizio che scegli vengono concordati per iscritto prima di qualsiasi lavoro a pagamento.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Barche in una baia vicino a Kaş, sulla costa licia', caption: 'Kaş, costa licia' },
      href: '/it#contact',
      action: 'Richiedi la pianificazione',
      linksLabel: 'Articoli collegati (in inglese)',
      links: [
        { label: 'Itinerario di sette giorni', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Cappadocia e mongolfiere', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'La Riviera turca', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Istanbul per la prima volta', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Visto e ingresso', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Guide al turismo medico',
      text: 'Informazioni generali per preparare un viaggio per cure: che cosa si può verificare di una clinica e quali domande è utile fare prima al proprio medico. Non forniamo consulenza medica.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Sala di trattamento vuota con un lettino bianco e blu', caption: 'Immagine illustrativa: sala di trattamento' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Leggi le guide (in inglese)',
      linksLabel: 'Articoli collegati',
      links: [{ label: 'Tutti gli articoli su questo tema (in inglese)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Raccontaci', 'il tuo viaggio.'], text: 'Raccontaci che viaggio privato hai in mente e quale aiuto ti serve per pianificarlo.', href: '/it#contact', action: 'Invia la richiesta' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: cliniche, hotel, ristoranti e transfer in Turchia', description: 'Cliniche di trapianto di capelli e dentistiche, hotel, ristoranti e società di transfer in Turchia, verificati con domande pubblicate. Per ogni informazione è indicato chi la afferma.' },
  eyebrow: 'Una guida preparata con informazioni pubbliche',
  lede: 'Luoghi in Turchia che abbiamo verificato con le stesse domande pubblicate. Non riceviamo alcun pagamento da nessuno di loro. Ogni scheda mostra che cosa dice una fonte indipendente, che cosa il luogo dice di sé e che cosa non sappiamo ancora.',
  stats: { examined: 'Luoghi esaminati', published: 'Schede pubblicate', leftOut: 'Non inclusi' },
  note: 'Ultimo aggiornamento: {date}. L\'ordine è alfabetico. Non è una classifica, e nulla in questa pagina è un consiglio medico.',
  tiers: {
    list: { label: 'In The ITO List', meaning: 'Ogni domanda d\'ingresso è stata confermata da una fonte che possiamo citare.' },
    reviewed: { label: 'Esaminato', meaning: 'Abbiamo letto le informazioni pubbliche. Almeno una domanda d\'ingresso è ancora aperta.' },
  },
  categories: {
    hair: { label: 'Trapianto di capelli', lede: 'Chirurghi e cliniche di Istanbul, verificati con cinque domande.' },
    dental: { label: 'Odontoiatria', lede: 'Cliniche dentistiche, verificate con le stesse cinque domande.' },
    hotel: { label: 'Hotel', lede: 'Strutture già segnalate da una selezione indipendente.' },
    restaurant: { label: 'Ristoranti', lede: 'Tavole presenti in una guida indipendente, verificando anche se ci mangia chi vive in città.' },
    transfer: { label: 'Transfer VIP', lede: 'Società di transfer, verificate per autorizzazioni e prezzo fisso scritto.' },
  },
  profiles: 'Le schede sono scritte in inglese.',
  leftOut: { title: 'Chi non abbiamo incluso', text: 'Non facciamo i nomi dei luoghi che lasciamo fuori. Pubblichiamo il motivo e il numero nella pagina in inglese.' },
  cta: { title: ['Vuoi che verifichiamo', 'un luogo per te?'], text: 'Scrivici quale clinica, hotel o società stai valutando e che cosa vuoi sapere.', href: '/it#contact', action: 'Invia la richiesta' },
  byline: 'Ricerca a cura della redazione di ITO. ITO non riceve alcun pagamento dai luoghi di questa pagina.',
};
