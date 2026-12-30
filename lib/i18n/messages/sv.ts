// Swedish text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Sweden and Swedish-speaking Finland, in the informal du form that Swedish sites use.
// Not translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Planera resan', language: 'Språk', navigation: 'Huvudmeny', open: 'Öppna menyn', close: 'Stäng menyn', menu: 'Din väg till Turkiet', search: 'Sök i guiderna', guideTopics: 'Ämnen i blogg och guider', help: 'Akut hjälp',
  contactHref: '/sv#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Privata resor', href: '/sv/services',
      description: 'En resa byggd kring dina intressen, dina datum och det tempo du trivs med.',
      overview: 'Så planerar vi privata resor',
      links: [
        { label: 'Upptäck resmålen', href: '/all-turkiye-destinations' },
        { label: 'Kultur, mat och upplevelser', href: '/blog?topic=experiences' },
        { label: 'Före resan', href: '/blog?topic=planning' },
        { label: 'När ska man åka', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Vårdresor', href: '/services/medical-tourism',
      description: 'Lär känna alternativen, förbered dina frågor och lägg upp resan kring behandlingen.',
      overview: 'Läs guiderna',
      links: [
        { label: 'Så kontrollerar du klinik och läkare', href: '/blog?topic=health&focus=verification' },
        { label: 'Kostnader och skriftliga offerter', href: '/blog?topic=health&focus=costs' },
        { label: 'Återhämtning och reseplanering', href: '/blog?topic=health&focus=recovery' },
        { label: 'Patienträttigheter och integritet', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Resmål', href: '/all-turkiye-destinations',
      description: 'Hitta ditt Turkiet: från några dagar i staden till en lugn kust.',
      overview: 'Alla resmål',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Kappadokien', href: '/destinations/cappadocia' },
        { label: 'Efesos', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Jämför resmål', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Guider', href: '/blog',
      description: 'Praktiska svar på frågorna som dyker upp före avresan.',
      overview: 'Alla artiklar',
      links: [
        { label: 'Sök i guiderna', href: '/blog#guide-search' },
        { label: 'Vårdresor', href: '/blog?topic=health' },
        { label: 'Resmål och resplaner', href: '/blog?topic=destinations' },
        { label: 'Boende och upplevelser', href: '/blog?topic=experiences' },
        { label: 'Före resan', href: '/blog?topic=planning' },
        { label: 'Säsonger och evenemang', href: '/blog?topic=seasons' },
        { label: 'Affärer och liv i Turkiet', href: '/blog?topic=business' },
        { label: 'Akut hjälp', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Om ITO', href: '/about',
      description: 'Lär känna ITO, vårt arbetssätt och våra redaktionella principer.',
      overview: 'Lär känna oss',
      links: [
        { label: 'Så arbetar vi och vad tjänsten kostar', href: '/how-we-work' },
        { label: 'Så granskar vi leverantörer', href: '/standard' },
        { label: 'Redaktionell linje', href: '/editorial-policy' },
        { label: 'Företagsuppgifter', href: '/legal-notice' },
        { label: 'Kontakta ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Vad tar dig till Turkiet?', 'Vilken resa tänker du dig?', 'Hur når vi dig?'],
  interest: 'Anledning till förfrågan', interestPlaceholder: 'Välj en anledning',
  interests: ['Planering av en privat resa', 'Allmän fråga'],
  unavailable: 'Just nu tar vi inte emot förfrågningar online för den här tjänsten.',
  timeline: 'När vill du resa?', timelinePlaceholder: 'Välj en ungefärlig tid',
  timelines: ['Inom 2 veckor', 'Om 2 till 4 veckor', 'Om 1 till 2 månader', 'Om 2 till 3 månader', 'Om 3 till 6 månader', 'Om mer än 6 månader', 'Jag har inte bestämt mig än'],
  optional: 'Valfritt',
  tripLabels: { groupSize: 'Antal resenärer', destination: 'Platser du funderar på', support: 'Vad behöver du hjälp med?' },
  destinations: ['Istanbul', 'Kappadokien', 'Egeiska kusten', 'Medelhavskusten', 'Flera regioner', 'En annan region', 'Jag har inte bestämt mig än'],
  support: ['Resplan', 'Val av boende', 'Val av transporter', 'Planera hela resan'],
  styles: ['Kultur och stadsliv', 'Mat och lokala upplevelser', 'Kust och lugnt tempo', 'Familjeresa'],
  stylesLabel: 'Vad vill du upptäcka?',
  tripNote: 'Vad är viktigast för dig på den här resan?',
  samples: {
    'istanbul-3-days': 'Med utgångspunkt i tre dagar i Istanbul',
    'istanbul-food-days': 'Matdagar i Istanbul',
    'kas-3-days': 'Tre lugna dagar i Kaş',
    'turkiye-5-days': 'Fem dagar i Istanbul och Kappadokien',
    'istanbul-car-free-family': 'Istanbul med barn, utan bil',
  },
  removeSample: 'Ta bort exemplet',
  questionTitle: 'Vad vill du fråga?',
  question: 'Din fråga',
  questionHelp: `Högst ${QUESTION_LIMIT} tecken. Skriv inga hälsouppgifter, id-nummer eller betalningsuppgifter.`,
  name: 'Ditt namn', namePlaceholder: 'För- och efternamn', country: 'Land', countryPlaceholder: 'Sverige, Finland…',
  contact: 'Hur vill du bli kontaktad?', contactPlaceholder: 'Välj ett sätt',
  contacts: ['E-post', 'WhatsApp', 'Telefonsamtal', 'Videosamtal'],
  email: 'E-postadress', phone: 'Telefonnummer', phoneHelp: 'Skriv numret med landsnummer, till exempel +46 70 123 45 67.',
  back: 'Tillbaka', next: 'Fortsätt →', send: 'Skicka förfrågan', sending: 'Skickar…', retry: 'Försök igen',
  errors: { select: 'Välj ett av alternativen.', required: 'Det här fältet måste fyllas i.', email: 'Ange en giltig e-postadress.', phone: 'Ange ett giltigt telefonnummer med + och landsnummer.', question: 'Skriv ett kort meddelande i vanlig text.' },
  failure: 'Vi kunde inte bekräfta att förfrågan kom fram. Dina uppgifter finns kvar i formuläret. Försök igen eller skriv direkt till ITO.',
  successTitle: 'Tack. Vi har tagit emot din förfrågan.',
  successTrip: 'ITO:s team läser din förfrågan och hör av sig för att prata om resplanen och vilken hjälp du behöver med planeringen.',
  successQuestion: 'ITO:s team läser din fråga.',
  successChannels: ['Vi svarar via e-post.', 'Vi skriver till dig på WhatsApp.', 'Vi ringer dig på numret du har angett.', 'Vi mejlar dig för att boka ett videosamtal.'],
  whatsapp: 'Skriv till oss på WhatsApp', directEmail: 'Mejla ITO',
  safety: 'Skicka inga journaler, bilder, id-handlingar eller betalningsuppgifter i ditt första meddelande.',
  privacy: 'Vi använder uppgifterna för att svara på din förfrågan.', privacyLink: 'Integritetspolicy',
  step: 'Steg {step} av {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Fråga ITO',
  title: 'Har du en fråga om din resa?',
  lede: 'Lämna dina uppgifter så svarar en person i ITO:s team dig personligen. Inget köptvång och inga automatiska säljsamtal.',
  points: ['Varje förfrågan läses av en människa', 'Vi svarar via e-post, WhatsApp, telefon eller videosamtal', 'Oberoende planering: du betalar oss, inte leverantörerna'],
  trip: 'Planering av en privat resa', other: 'Allmän fråga',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turkiet: reseguider och planering av privata resor | Itinerary of Türkiye',
    description: 'Upptäck resmål i Turkiet, läs praktiska guider om resor och vårdresor eller planera din privata resa med ITO:s oberoende team.',
  },
  skip: 'Gå till innehållet', eyebrow: 'Din oberoende guide till Turkiet',
  title: 'Upptäck Turkiet, med klarhet från början.',
  intro: 'Jämför resmål, läs praktiska guider eller planera din privata resa med ITO.',
  photoAlt: 'Istanbuls silhuett med minareter mot en orange himmel i solnedgången', caption: 'Istanbul i solnedgången',
  browse: 'Berätta om din resa', browseHref: '#contact',
  moreGuides: 'Guider och artiklar',
  essentialsTitle: 'Bra att veta före avresan',
  essentials: [
    { label: 'Visum och inresa', description: 'Vad som gäller för ditt pass', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Från flygplatsen till hotellet', description: 'Förbindelser från Istanbuls två flygplatser', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Resebudget', description: 'Ett exempel på vad resan kostar', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Var ska man bo', description: 'Välj rätt område', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM-kort och internet', description: 'Uppkopplad redan vid ankomsten', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Akut hjälp', description: 'Nödnummer och officiella instanser', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Vilken resa tänker du dig?', planningIntro: 'För privata resor kommer vi skriftligt överens om uppdragets omfattning och vår avgift innan vi börjar. Kostnader hos andra leverantörer redovisas separat.',
  tourismTitle: 'Privata resor', tourismCopy: 'En rutt byggd kring intressen, tid och tempo. Vi går tillsammans igenom vilken hjälp du behöver med boende, guider och transfer.', tourismAction: 'Så planerar vi privata resor',
  healthTitle: 'Guider om vårdresor', healthCopy: 'Läs om hur du kontrollerar en kliniks uppgifter, jämför skriftliga offerter och förbereder frågor om eftervården hemma. Medicinska beslut fattar du tillsammans med din läkare.', healthAction: 'Läs informationssidan',
  healthGuide: { label: 'Alla guider i ämnet', description: 'Allmän information som hjälper dig att förbereda dig.', href: '/blog?topic=health', english: true },
  placesTitle: 'Var ska man börja?', places: [
    { label: 'Istanbul', description: 'Stadsdelar, museer och promenader längs Bosporen.', href: '/destinations/istanbul', english: true },
    { label: 'Kappadokien', description: 'Dalar, städer uthuggna i berget och var man bor.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'Gamla stan, kusten och de antika platserna.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Först klarhet. Sedan beslut.', steps: [
    { title: 'Berätta om dina planer', copy: 'Skriv varför du reser, vilka datum som kan passa och vilken hjälp du söker.' },
    { title: 'Vi sätter ramarna', copy: 'Vi reder ut vad ITO kan ta hand om och vad som ligger på dig eller en annan leverantör.' },
    { title: 'Skriftlig överenskommelse', copy: 'Innan något betalt arbete börjar kan du läsa vad tjänsten kostar, vad som ingår och vilka kostnader hos leverantörer som tillkommer.' },
  ], processLink: 'Så arbetar vi och vad tjänsten kostar', aboutTitle: 'Om ITO', aboutCopy: 'Guider för dig som förbereder resan själv, och personlig planering när du vill ha någon vid din sida.', aboutLink: 'Lär känna ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Vad vill du planera?', contactCopy: 'Be om planering av en privat resa eller ställ en allmän fråga.', contactNote: 'Skicka inga hälsouppgifter, medicinska handlingar, id-handlingar eller betalningsuppgifter i din första förfrågan.',
  privateInterest: 'Planering av en privat resa', otherInterest: 'Allmän fråga', footerLabel: 'Om ITO',
  footerLinks: [
    { label: 'Integritet', href: '/privacy', english: true },
    { label: 'Villkor', href: '/terms', english: true },
    { label: 'Företagsuppgifter', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/sv', homeLabel: 'ITO. Itinerary of Türkiye, startsida', navLabel: 'Länkar i sidfoten', legalLabel: 'Juridisk information',
  groups: [
    { title: 'Upptäck Turkiet', links: [{ label: 'The ITO List', href: '/sv/the-ito-list' }, { label: 'Guider och artiklar (på engelska)', href: '/blog' }, { label: 'Alla resmål (på engelska)', href: '/all-turkiye-destinations' }] },
    { title: 'Planera med ITO', links: [{ label: 'Tjänster', href: '/sv/services' }, { label: 'Kontakt', href: '/sv#contact' }] },
    { title: 'Om ITO', links: [{ label: 'Om oss (på engelska)', href: '/about' }] },
  ],
  legal: [
    { label: 'Integritet (på engelska)', href: '/privacy', hrefLang: 'en' },
    { label: 'Villkor (på engelska)', href: '/terms', hrefLang: 'en' },
    { label: 'Företagsuppgifter (på engelska)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Tjänster: planering av privata resor i Turkiet | Itinerary of Türkiye',
    description: 'Planering av privata resor i Turkiet efter dina intressen och datum, och praktiska guider för att förbereda resan eller en vårdresa.',
  },
  eyebrow: 'Det här gör vi',
  title: ['Våra', 'tjänster.'],
  lede: 'Personlig planering av privata resor och praktiska guider som förbereder ditt besök i Turkiet.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Båtar i hamnen i Kaleiçi, Antalyas gamla stad', caption: 'Hamnen i Kaleiçi, Antalya' },
  services: [
    {
      title: 'Planering av privata resor',
      text: 'Vi lägger upp en privat resplan efter dina intressen och datum. Hur mycket hjälp du får med boende, guider och transfer, och det fasta arvodet för den servicenivå du väljer, bestäms skriftligt innan något betalt arbete börjar.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Båtar i en vik nära Kaş på den lykiska kusten', caption: 'Kaş, lykiska kusten' },
      href: '/sv#contact',
      action: 'Be om planering',
      linksLabel: 'Relaterade artiklar (på engelska)',
      links: [
        { label: 'Resplan för sju dagar', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Kappadokien och luftballongerna', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Turkiska rivieran', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Första gången i Istanbul', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Visum och inresa', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Guider om vårdresor',
      text: 'Allmän information för dig som förbereder en vårdresa: vad som går att kontrollera om en klinik och vilka frågor som är bra att ställa till din egen läkare först. Vi ger inte medicinsk rådgivning.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Tomt behandlingsrum med en vit och blå brits', caption: 'Illustrationsbild: behandlingsrum' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Läs guiderna (på engelska)',
      linksLabel: 'Relaterade artiklar',
      links: [{ label: 'Alla artiklar i ämnet (på engelska)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Berätta om', 'din resa.'], text: 'Berätta vilken privat resa du tänker dig och vilken hjälp du behöver med planeringen.', href: '/sv#contact', action: 'Skicka förfrågan' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: kliniker, hotell, restauranger och transfer i Turkiet', description: 'Kliniker för hårtransplantation och tandvård, hotell, restauranger och transferföretag i Turkiet, granskade med publicerade frågor. För varje uppgift står det vem som säger den.' },
  eyebrow: 'En guide byggd på offentlig information',
  lede: 'Platser i Turkiet som vi har granskat med samma publicerade frågor. Vi tar inte emot betalning från någon av dem. Varje profil visar vad en oberoende källa säger, vad platsen säger om sig själv och vad vi ännu inte vet.',
  stats: { examined: 'Granskade platser', published: 'Publicerade profiler', leftOut: 'Inte med' },
  note: 'Senast uppdaterad: {date}. Ordningen är alfabetisk. Det är ingen rangordning, och inget på sidan är medicinsk rådgivning.',
  tiers: {
    list: { label: 'På The ITO List', meaning: 'Varje ingångsfråga har bekräftats av en källa som vi kan hänvisa till.' },
    reviewed: { label: 'Granskad', meaning: 'Vi har läst den offentliga informationen. Minst en ingångsfråga är fortfarande öppen.' },
  },
  categories: {
    hair: { label: 'Hårtransplantation', lede: 'Kirurger och kliniker i Istanbul, granskade med fem frågor.' },
    dental: { label: 'Tandvård', lede: 'Tandkliniker, granskade med samma fem frågor.' },
    hotel: { label: 'Hotell', lede: 'Hotell som redan lyfts fram av ett oberoende urval.' },
    restaurant: { label: 'Restauranger', lede: 'Restauranger som finns i en oberoende guide, där vi också har kontrollerat om stadens egna invånare äter där.' },
    transfer: { label: 'VIP-transfer', lede: 'Transferföretag, granskade för tillstånd och fast skriftligt pris.' },
  },
  profiles: 'Profilerna är skrivna på engelska.',
  leftOut: { title: 'De som inte kom med', text: 'Vi namnger inte de platser som vi lämnar utanför. Orsaken och antalet publicerar vi på den engelska sidan.' },
  cta: { title: ['Vill du att vi granskar', 'en plats åt dig?'], text: 'Skriv vilken klinik, vilket hotell eller vilket företag du funderar på och vad du vill veta.', href: '/sv#contact', action: 'Skicka förfrågan' },
  byline: 'Research av ITO:s redaktion. ITO tar inte emot betalning från platserna på den här sidan.',
};
