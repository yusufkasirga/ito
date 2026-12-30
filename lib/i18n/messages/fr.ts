// French text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in France, Belgium and Switzerland with "vous" and French
// punctuation (\u00a0 is the non-breaking space before ? and :), not translated
// line by line. Guides are still English, so their links carry `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Préparer votre séjour', language: 'Langue', navigation: 'Navigation principale', open: 'Ouvrir le menu', close: 'Fermer le menu', menu: 'Votre chemin vers la Turquie', search: 'Chercher dans les guides', guideTopics: 'Thèmes du blog et des guides', help: 'Aide urgente',
  contactHref: '/fr#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Voyages privés', href: '/fr/services',
      description: 'Un voyage construit autour de vos envies, de vos dates et du rythme qui vous convient.',
      overview: 'Découvrir la planification de voyages privés',
      links: [
        { label: 'Explorer les destinations', href: '/all-turkiye-destinations' },
        { label: 'Culture, table et expériences', href: '/blog?topic=experiences' },
        { label: 'Avant le départ', href: '/blog?topic=planning' },
        { label: 'Quand partir', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Tourisme médical', href: '/services/medical-tourism',
      description: 'Comprenez vos options, préparez vos questions et organisez le voyage autour du traitement.',
      overview: 'Lire les guides',
      links: [
        { label: 'Vérifier une clinique et un praticien', href: '/blog?topic=health&focus=verification' },
        { label: 'Coûts et devis écrits', href: '/blog?topic=health&focus=costs' },
        { label: 'Convalescence et organisation du voyage', href: '/blog?topic=health&focus=recovery' },
        { label: 'Droits du patient et confidentialité', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Destinations', href: '/all-turkiye-destinations',
      description: 'Trouvez votre Turquie, de quelques jours en ville à un littoral paisible.',
      overview: 'Toutes les destinations',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Cappadoce', href: '/destinations/cappadocia' },
        { label: 'Éphèse', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Comparer les destinations', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog et guides', href: '/blog',
      description: 'Des réponses pratiques aux questions que l’on se pose avant de partir.',
      overview: 'Tous les articles',
      links: [
        { label: 'Chercher dans les guides', href: '/blog#guide-search' },
        { label: 'Tourisme médical', href: '/blog?topic=health' },
        { label: 'Destinations et itinéraires', href: '/blog?topic=destinations' },
        { label: 'Séjours et expériences', href: '/blog?topic=experiences' },
        { label: 'Avant le départ', href: '/blog?topic=planning' },
        { label: 'Saisons et événements', href: '/blog?topic=seasons' },
        { label: 'Affaires et vie en Turquie', href: '/blog?topic=business' },
        { label: 'Aide urgente', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'À propos d’ITO', href: '/about',
      description: 'Découvrez ITO, notre façon de travailler et nos principes éditoriaux.',
      overview: 'Faire connaissance',
      links: [
        { label: 'Fonctionnement et frais de service', href: '/how-we-work' },
        { label: 'Critères d’examen des prestataires', href: '/standard' },
        { label: 'Politique éditoriale', href: '/editorial-policy' },
        { label: 'Informations sur la société', href: '/legal-notice' },
        { label: 'Contacter ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Qu’est-ce qui vous amène en Turquie\u00a0?', 'Quel voyage préparez-vous\u00a0?', 'Comment pouvons-nous vous joindre\u00a0?'],
  interest: 'Objet de la demande', interestPlaceholder: 'Choisissez un objet',
  interests: ['Planification d’un voyage privé', 'Question générale'],
  unavailable: 'Les demandes en ligne ne sont pas disponibles pour ce service pour le moment.',
  timeline: 'Quand souhaitez-vous partir\u00a0?', timelinePlaceholder: 'Choisissez une période approximative',
  timelines: ['Dans les 2 semaines', 'Dans 2 à 4 semaines', 'Dans 1 à 2 mois', 'Dans 2 à 3 mois', 'Dans 3 à 6 mois', 'Dans plus de 6 mois', 'Pas encore décidé'],
  optional: 'Facultatif',
  tripLabels: { groupSize: 'Nombre de voyageurs', destination: 'Lieux que vous envisagez', support: 'Pour quoi souhaitez-vous de l’aide\u00a0?' },
  destinations: ['Istanbul', 'Cappadoce', 'Côte égéenne', 'Côte méditerranéenne', 'Plusieurs régions', 'Une autre région', 'Pas encore décidé'],
  support: ['Itinéraire', 'Choix d’hébergement', 'Transports sur place', 'Organisation de tout le voyage'],
  styles: ['Culture et vie en ville', 'Table et expériences locales', 'Littoral et voyage tranquille', 'Voyage en famille'],
  stylesLabel: 'Que souhaitez-vous découvrir\u00a0?',
  tripNote: 'Qu’est-ce qui compte le plus pour vous dans ce voyage\u00a0?',
  samples: {
    'istanbul-3-days': 'À partir de l’itinéraire de trois jours à Istanbul',
    'istanbul-food-days': 'Journées gourmandes à Istanbul',
    'kas-3-days': 'Trois jours paisibles à Kaş',
    'turkiye-5-days': 'Cinq jours entre Istanbul et la Cappadoce',
    'istanbul-car-free-family': 'Istanbul en famille, sans voiture',
  },
  removeSample: 'Retirer l’exemple',
  questionTitle: 'Que souhaitez-vous demander\u00a0?',
  question: 'Votre question',
  questionHelp: `${QUESTION_LIMIT} caractères au maximum. N’indiquez ni informations de santé, ni numéros de pièces d’identité, ni données de paiement.`,
  name: 'Votre nom', namePlaceholder: 'Nom et prénom', country: 'Pays', countryPlaceholder: 'France, Belgique, Suisse…',
  contact: 'Moyen de contact préféré', contactPlaceholder: 'Choisissez un moyen',
  contacts: ['E-mail', 'WhatsApp', 'Appel téléphonique', 'Appel vidéo'],
  email: 'E-mail', phone: 'Numéro de téléphone', phoneHelp: 'Indiquez le numéro avec l’indicatif du pays, par exemple +33 6 12 34 56 78.',
  back: 'Retour', next: 'Continuer →', send: 'Envoyer la demande', sending: 'Envoi en cours…', retry: 'Réessayer',
  errors: { select: 'Veuillez choisir une option.', required: 'Ce champ est obligatoire.', email: 'Saisissez une adresse e-mail valide.', phone: 'Saisissez un numéro de téléphone valide, avec + et l’indicatif du pays.', question: 'Écrivez un court message en texte simple.' },
  failure: 'Nous n’avons pas pu confirmer la réception de votre demande. Vos informations sont toujours dans le formulaire. Vous pouvez réessayer ou contacter ITO directement.',
  successTitle: 'Merci. Votre demande a bien été enregistrée.',
  successTrip: 'L’équipe d’ITO étudiera votre demande et échangera avec vous sur l’itinéraire et l’aide dont vous avez besoin.',
  successQuestion: 'L’équipe d’ITO étudiera votre question.',
  successChannels: ['Nous vous répondrons par e-mail.', 'Nous vous écrirons sur WhatsApp.', 'Nous vous appellerons au numéro indiqué.', 'Nous vous écrirons par e-mail pour convenir d’un appel vidéo.'],
  whatsapp: 'Nous écrire sur WhatsApp', directEmail: 'Écrire à ITO par e-mail',
  safety: 'Merci de ne joindre à votre premier message ni comptes rendus médicaux, ni photos, ni pièces d’identité, ni données de paiement.',
  privacy: 'Nous utilisons ces informations pour répondre à votre demande.', privacyLink: 'Politique de confidentialité',
  step: 'Étape {step} sur {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Demandez à ITO',
  title: 'Une question sur votre voyage\u00a0?',
  lede: 'Laissez vos coordonnées et un membre de l’équipe d’ITO vous répondra personnellement. Sans engagement et sans appels commerciaux automatisés.',
  points: ['Chaque demande est lue par une personne', 'Réponse par e-mail, WhatsApp, téléphone ou appel vidéo', 'Une planification indépendante\u00a0: c’est vous qui nous payez, pas les prestataires'],
  trip: 'Planification d’un voyage privé', other: 'Question générale',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turquie\u00a0: guides de voyage et planification de voyages privés | Itinerary of Türkiye',
    description: 'Explorez les destinations de Turquie, lisez des guides pratiques sur le voyage et le tourisme médical, ou préparez votre voyage privé avec l’équipe indépendante d’ITO.',
  },
  skip: 'Aller au contenu', eyebrow: 'Votre guide indépendant de la Turquie',
  title: 'Découvrez la Turquie, l’esprit tranquille.',
  intro: 'Comparez les destinations, lisez des guides pratiques ou préparez votre voyage privé avec ITO.',
  photoAlt: 'La silhouette d’Istanbul et ses minarets sous un ciel orangé au coucher du soleil', caption: 'Istanbul au coucher du soleil',
  browse: 'Parlez-nous de votre voyage', browseHref: '#contact',
  moreGuides: 'Guides et articles',
  essentialsTitle: 'À savoir avant le départ',
  essentials: [
    { label: 'Visa et entrée', description: 'Ce qu’exige votre passeport', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'De l’aéroport à l’hôtel', description: 'Les transferts depuis les aéroports d’Istanbul', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Budget du voyage', description: 'Un exemple de dépenses', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Où séjourner', description: 'Choisir le bon quartier', href: '/blog?q=where+to+stay', english: true },
    { label: 'Carte SIM et internet', description: 'Connecté dès l’arrivée', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Aide urgente', description: 'Numéro d’urgence et organismes officiels', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Quel voyage préparez-vous\u00a0?', planningIntro: 'Pour un voyage privé, nous convenons par écrit de l’étendue du travail et des frais de service avant de commencer. Les coûts des autres prestataires sont indiqués à part.',
  tourismTitle: 'Voyages privés', tourismCopy: 'Un itinéraire selon vos envies, votre temps et votre rythme. Nous voyons ensemble l’aide qu’il vous faut pour l’hébergement, les guides et les transferts.', tourismAction: 'Découvrir la planification de voyages privés',
  healthTitle: 'Guides sur le tourisme médical', healthCopy: 'Lisez comment vérifier les informations d’une clinique, comparer des devis écrits et préparer vos questions sur le suivi après le retour. Les décisions médicales se prennent avec votre médecin.', healthAction: 'Lire la page d’information',
  healthGuide: { label: 'Tous les guides sur ce thème', description: 'Des informations générales pour vous préparer.', href: '/blog?topic=health', english: true },
  placesTitle: 'Par où commencer\u00a0?', places: [
    { label: 'Istanbul', description: 'Quartiers, musées et promenades le long du Bosphore.', href: '/destinations/istanbul', english: true },
    { label: 'Cappadoce', description: 'Vallées, cités troglodytiques et choix du lieu de séjour.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'La vieille ville, le littoral et les sites antiques.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'La clarté d’abord. La décision ensuite.', steps: [
    { title: 'Parlez-nous de votre projet', copy: 'Indiquez le motif du voyage, les dates possibles et l’aide que vous recherchez.' },
    { title: 'Nous définissons le périmètre', copy: 'Nous précisons ce qu’ITO peut prendre en charge et ce qui reste de votre côté ou chez un autre prestataire.' },
    { title: 'Un accord écrit', copy: 'Avant tout travail payant, vous vérifiez les frais de service, ce qu’ils couvrent et les coûts distincts des prestataires.' },
  ], processLink: 'Fonctionnement et frais de service', aboutTitle: 'À propos d’ITO', aboutCopy: 'Des guides pour vous préparer par vous-même, et une planification personnelle quand vous souhaitez être accompagné.', aboutLink: 'Découvrir ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Que souhaitez-vous organiser\u00a0?', contactCopy: 'Demandez la planification d’un voyage privé ou posez une question générale.', contactNote: 'Merci de ne transmettre dans votre première demande ni informations de santé, ni documents médicaux, ni pièces d’identité, ni données de paiement.',
  privateInterest: 'Planification d’un voyage privé', otherInterest: 'Question générale', footerLabel: 'Informations sur ITO',
  footerLinks: [
    { label: 'Confidentialité', href: '/privacy', english: true },
    { label: 'Conditions', href: '/terms', english: true },
    { label: 'Informations sur la société', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/fr', homeLabel: 'ITO. Itinerary of Türkiye, accueil', navLabel: 'Pied de page', legalLabel: 'Mentions légales',
  groups: [
    { title: 'Découvrir la Turquie', links: [{ label: 'The ITO List', href: '/fr/the-ito-list' }, { label: 'Guides et articles (en anglais)', href: '/blog' }, { label: 'Toutes les destinations (en anglais)', href: '/all-turkiye-destinations' }] },
    { title: 'Préparer avec ITO', links: [{ label: 'Services', href: '/fr/services' }, { label: 'Contact', href: '/fr#contact' }] },
    { title: 'À propos d’ITO', links: [{ label: 'Qui sommes-nous (en anglais)', href: '/about' }] },
  ],
  legal: [
    { label: 'Confidentialité (en anglais)', href: '/privacy', hrefLang: 'en' },
    { label: 'Conditions (en anglais)', href: '/terms', hrefLang: 'en' },
    { label: 'Informations sur la société (en anglais)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Services\u00a0: planification de voyages privés en Turquie | Itinerary of Türkiye',
    description: 'Planification de voyages privés en Turquie selon vos envies et vos dates, et guides pratiques pour préparer un séjour ou un voyage médical.',
  },
  eyebrow: 'Ce que nous faisons',
  title: ['Nos', 'services.'],
  lede: 'Une planification personnelle de voyages privés et des guides pratiques pour préparer votre séjour en Turquie.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Des bateaux dans le port de la vieille ville de Kaleiçi, à Antalya', caption: 'Port de Kaleiçi, Antalya' },
  services: [
    {
      title: 'Planification de voyages privés',
      text: 'Nous construisons un itinéraire privé selon vos envies et vos dates. L’étendue de l’aide pour l’hébergement, les guides et les transferts, ainsi que les honoraires fixes de la formule choisie, sont convenus par écrit avant tout travail payant.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Des bateaux dans une baie près de Kaş, sur la côte lycienne', caption: 'Kaş, côte lycienne' },
      href: '/fr#contact',
      action: 'Demander une planification',
      linksLabel: 'Articles liés (en anglais)',
      links: [
        { label: 'Itinéraire de sept jours', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'La Cappadoce et ses montgolfières', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'La Riviera turque', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Istanbul pour une première visite', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Visa et entrée', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Guides sur le tourisme médical',
      text: 'Des informations générales pour préparer un voyage médical\u00a0: ce que l’on peut vérifier au sujet d’une clinique et les questions à aborder au préalable avec votre médecin. Nous ne donnons pas d’avis médical.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Une salle de soins vide avec une table d’examen blanche et bleue', caption: 'Illustration\u00a0: salle de soins' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Lire les guides (en anglais)',
      linksLabel: 'Articles liés',
      links: [{ label: 'Tous les articles sur ce thème (en anglais)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Parlez-nous', 'de votre voyage.'], text: 'Décrivez le voyage privé que vous envisagez et l’aide dont vous avez besoin pour le préparer.', href: '/fr#contact', action: 'Envoyer une demande' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List : cliniques, hôtels, restaurants et transferts en Turquie', description: 'Cliniques de greffe de cheveux et dentaires, hôtels, restaurants et sociétés de transfert en Turquie, vérifiés à partir de questions publiées. Chaque information indique qui l’affirme.' },
  eyebrow: 'Un guide établi à partir d’informations publiques',
  lede: 'Des adresses en Turquie que nous avons vérifiées à partir des mêmes questions publiées. Nous ne recevons aucun paiement de leur part. Chaque fiche montre ce que dit une source indépendante, ce que l’établissement dit de lui-même et ce que nous ne savons pas encore.',
  stats: { examined: 'Adresses examinées', published: 'Fiches publiées', leftOut: 'Non retenues' },
  note: 'Dernière mise à jour : {date}. L’ordre est alphabétique. Ce n’est pas un classement, et rien ici ne constitue un avis médical.',
  tiers: {
    list: { label: 'Dans The ITO List', meaning: 'Chaque question d’entrée a été confirmée par une source que nous pouvons citer.' },
    reviewed: { label: 'Examiné', meaning: 'Nous avons lu les informations publiques. Au moins une question d’entrée reste ouverte.' },
  },
  categories: {
    hair: { label: 'Greffe de cheveux', lede: 'Chirurgiens et cliniques d’Istanbul, vérifiés à partir de cinq questions.' },
    dental: { label: 'Soins dentaires', lede: 'Cliniques dentaires, vérifiées à partir des mêmes cinq questions.' },
    hotel: { label: 'Hôtels', lede: 'Des hébergements déjà distingués par une sélection indépendante.' },
    restaurant: { label: 'Restaurants', lede: 'Des tables présentes dans un guide indépendant, en vérifiant aussi si les habitants y mangent.' },
    transfer: { label: 'Transferts VIP', lede: 'Sociétés de transfert, vérifiées sur leurs autorisations et sur un prix fixe écrit.' },
  },
  profiles: 'Les fiches sont rédigées en anglais.',
  leftOut: { title: 'Qui nous n’avons pas retenu', text: 'Nous ne nommons pas les adresses que nous écartons. Nous publions le motif et le nombre sur la page en anglais.' },
  cta: { title: ['Vous souhaitez que nous vérifiions', 'une adresse pour vous\u00a0?'], text: 'Dites-nous quelle clinique, quel hôtel ou quelle société vous envisagez et ce que vous voulez savoir.', href: '/fr#contact', action: 'Envoyer la demande' },
  byline: 'Recherches menées par l’équipe éditoriale d’ITO. ITO ne reçoit aucun paiement des adresses de cette page.',
};
