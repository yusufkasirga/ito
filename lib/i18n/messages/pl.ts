// Polish text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Poland in the direct second person that Polish sites
// use, without gendered forms, not translated line by line. Guides are still
// English, so their links carry `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Zaplanuj wizytę', language: 'Język', navigation: 'Menu główne', open: 'Otwórz menu', close: 'Zamknij menu', menu: 'Twoja droga do Turcji', search: 'Szukaj w poradnikach', guideTopics: 'Tematy bloga i poradników', help: 'Pilna pomoc',
  contactHref: '/pl#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Podróże prywatne', href: '/pl/services',
      description: 'Trasa ułożona wokół Twoich zainteresowań, terminu i tempa, które lubisz.',
      overview: 'Zobacz, jak planujemy podróże prywatne',
      links: [
        { label: 'Poznaj kierunki', href: '/all-turkiye-destinations' },
        { label: 'Kultura, kuchnia i przeżycia', href: '/blog?topic=experiences' },
        { label: 'Przed wyjazdem', href: '/blog?topic=planning' },
        { label: 'Kiedy jechać', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Turystyka medyczna', href: '/services/medical-tourism',
      description: 'Poznaj możliwości, przygotuj pytania i zaplanuj wyjazd wokół terminu zabiegu.',
      overview: 'Czytaj poradniki',
      links: [
        { label: 'Jak sprawdzić klinikę i lekarza', href: '/blog?topic=health&focus=verification' },
        { label: 'Koszty i pisemne wyceny', href: '/blog?topic=health&focus=costs' },
        { label: 'Rekonwalescencja i plan podróży', href: '/blog?topic=health&focus=recovery' },
        { label: 'Prawa pacjenta i prywatność', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Kierunki', href: '/all-turkiye-destinations',
      description: 'Znajdź swoją Turcję: od kilku dni w mieście po spokojne wybrzeże.',
      overview: 'Wszystkie kierunki',
      links: [
        { label: 'Stambuł', href: '/destinations/istanbul' },
        { label: 'Kapadocja', href: '/destinations/cappadocia' },
        { label: 'Efez', href: '/destinations/ephesus' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Porównaj kierunki', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Blog i poradniki', href: '/blog',
      description: 'Praktyczne odpowiedzi na pytania, które pojawiają się przed wyjazdem.',
      overview: 'Wszystkie artykuły',
      links: [
        { label: 'Szukaj w poradnikach', href: '/blog#guide-search' },
        { label: 'Turystyka medyczna', href: '/blog?topic=health' },
        { label: 'Kierunki i trasy', href: '/blog?topic=destinations' },
        { label: 'Noclegi i przeżycia', href: '/blog?topic=experiences' },
        { label: 'Przed wyjazdem', href: '/blog?topic=planning' },
        { label: 'Pory roku i wydarzenia', href: '/blog?topic=seasons' },
        { label: 'Biznes i życie w Turcji', href: '/blog?topic=business' },
        { label: 'Pilna pomoc', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'O ITO', href: '/about',
      description: 'Poznaj ITO, nasz sposób pracy i zasady redakcyjne.',
      overview: 'Poznaj nas',
      links: [
        { label: 'Jak pracujemy i ile to kosztuje', href: '/how-we-work' },
        { label: 'Kryteria oceny usługodawców', href: '/standard' },
        { label: 'Zasady redakcyjne', href: '/editorial-policy' },
        { label: 'Dane firmy', href: '/legal-notice' },
        { label: 'Kontakt z ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Co sprowadza Cię do Turcji?', 'Jaką podróż planujesz?', 'Jak możemy się z Tobą skontaktować?'],
  interest: 'Czego dotyczy zapytanie', interestPlaceholder: 'Wybierz temat',
  interests: ['Planowanie podróży prywatnej', 'Pytanie ogólne'],
  unavailable: 'Dla tej usługi zapytania online są obecnie niedostępne.',
  timeline: 'Kiedy chcesz jechać?', timelinePlaceholder: 'Wybierz przybliżony termin',
  timelines: ['W ciągu 2 tygodni', 'Za 2–4 tygodnie', 'Za 1–2 miesiące', 'Za 2–3 miesiące', 'Za 3–6 miesięcy', 'Za ponad 6 miesięcy', 'Jeszcze nie wiem'],
  optional: 'Opcjonalnie',
  tripLabels: { groupSize: 'Liczba podróżnych', destination: 'Miejsca, które bierzesz pod uwagę', support: 'W czym mamy pomóc?' },
  destinations: ['Stambuł', 'Kapadocja', 'Wybrzeże Egejskie', 'Wybrzeże Śródziemnomorskie', 'Kilka regionów', 'Inny region', 'Jeszcze nie wiem'],
  support: ['Plan podróży', 'Wybór noclegów', 'Transport na miejscu', 'Zaplanowanie całego wyjazdu'],
  styles: ['Kultura i życie miasta', 'Kuchnia i lokalne przeżycia', 'Wybrzeże i spokojne tempo', 'Wyjazd rodzinny'],
  stylesLabel: 'Co chcesz odkryć?',
  tripNote: 'Co jest dla Ciebie najważniejsze w tej podróży?',
  samples: {
    'istanbul-3-days': 'Na podstawie trzydniowego planu Stambułu',
    'istanbul-food-days': 'Kulinarne dni w Stambule',
    'kas-3-days': 'Trzy spokojne dni w Kaş',
    'turkiye-5-days': 'Pięć dni w Stambule i Kapadocji',
    'istanbul-car-free-family': 'Stambuł z dziećmi bez samochodu',
  },
  removeSample: 'Usuń przykład',
  questionTitle: 'O co chcesz zapytać?',
  question: 'Twoje pytanie',
  questionHelp: `Do ${QUESTION_LIMIT} znaków. Nie podawaj informacji o zdrowiu, numerów dokumentów ani danych płatniczych.`,
  name: 'Imię i nazwisko', namePlaceholder: 'Imię i nazwisko', country: 'Kraj', countryPlaceholder: 'Polska, Wielka Brytania, Niemcy…',
  contact: 'Preferowany sposób kontaktu', contactPlaceholder: 'Wybierz sposób kontaktu',
  contacts: ['E-mail', 'WhatsApp', 'Rozmowa telefoniczna', 'Rozmowa wideo'],
  email: 'E-mail', phone: 'Numer telefonu', phoneHelp: 'Podaj numer z kierunkowym kraju, na przykład +48 601 234 567.',
  back: 'Wstecz', next: 'Dalej →', send: 'Wyślij zapytanie', sending: 'Wysyłanie…', retry: 'Spróbuj ponownie',
  errors: { select: 'Wybierz jedną z opcji.', required: 'To pole jest wymagane.', email: 'Podaj poprawny adres e-mail.', phone: 'Podaj poprawny numer telefonu ze znakiem + i kierunkowym kraju.', question: 'Napisz krótką wiadomość zwykłym tekstem.' },
  failure: 'Nie udało się potwierdzić odbioru zapytania. Twoje dane zostały w formularzu. Spróbuj ponownie albo skontaktuj się z ITO bezpośrednio.',
  successTitle: 'Dziękujemy. Zapytanie zostało zapisane.',
  successTrip: 'Zespół ITO zapozna się z zapytaniem i omówi z Tobą trasę oraz zakres planowania.',
  successQuestion: 'Zespół ITO zapozna się z Twoim pytaniem.',
  successChannels: ['Odpowiemy e-mailem.', 'Napiszemy do Ciebie na WhatsAppie.', 'Zadzwonimy pod podany numer.', 'Napiszemy e-mail, żeby umówić rozmowę wideo.'],
  whatsapp: 'Napisz do nas na WhatsAppie', directEmail: 'Napisz e-mail do ITO',
  safety: 'W pierwszej wiadomości nie przesyłaj dokumentacji medycznej, zdjęć, dokumentów tożsamości ani danych płatniczych.',
  privacy: 'Tych danych używamy, żeby odpowiedzieć na Twoje zapytanie.', privacyLink: 'Polityka prywatności',
  step: 'Krok {step} z {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Zapytaj ITO',
  title: 'Masz pytanie o swoją podróż?',
  lede: 'Zostaw swoje dane, a ktoś z zespołu ITO odpowie Ci osobiście. Bez zobowiązań i bez automatycznych telefonów sprzedażowych.',
  points: ['Każde zapytanie czyta człowiek', 'Odpowiadamy e-mailem, przez WhatsApp, telefonicznie lub na wideo', 'Niezależne planowanie: płacisz nam Ty, nie usługodawcy'],
  trip: 'Planowanie podróży prywatnej', other: 'Pytanie ogólne',
};

export const home: HomeMessages = {
  meta: {
    title: 'Turcja: poradniki i planowanie podróży prywatnych | Itinerary of Türkiye',
    description: 'Poznaj kierunki w Turcji, czytaj praktyczne poradniki o podróży i turystyce medycznej albo zaplanuj prywatny wyjazd z niezależnym zespołem ITO.',
  },
  skip: 'Przejdź do treści', eyebrow: 'Twój niezależny przewodnik po Turcji',
  title: 'Odkryj Turcję. Z dobrym planem.',
  intro: 'Porównaj kierunki, przeczytaj praktyczne poradniki albo zaplanuj prywatną podróż z ITO.',
  photoAlt: 'Panorama Stambułu z minaretami meczetu na tle pomarańczowego nieba o zachodzie słońca', caption: 'Stambuł o zachodzie słońca',
  browse: 'Opowiedz nam o swojej podróży', browseHref: '#contact',
  moreGuides: 'Poradniki i artykuły',
  essentialsTitle: 'Co warto wiedzieć przed wyjazdem',
  essentials: [
    { label: 'Wiza i wjazd', description: 'Czego wymaga Twój paszport', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Z lotniska do hotelu', description: 'Dojazd z lotnisk w Stambule', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Budżet podróży', description: 'Przykładowe koszty wyjazdu', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Gdzie się zatrzymać', description: 'Wybór okolicy na nocleg', href: '/blog?q=where+to+stay', english: true },
    { label: 'Karta SIM i internet', description: 'Łączność od razu po przylocie', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Pilna pomoc', description: 'Numer alarmowy i oficjalne instytucje', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Jaką podróż planujesz?', planningIntro: 'Przy planowaniu podróży prywatnej zakres pracy i opłatę za usługę ustalamy na piśmie, zanim zaczniemy. Koszty innych usługodawców podajemy osobno.',
  tourismTitle: 'Podróże prywatne', tourismCopy: 'Trasa dopasowana do Twoich zainteresowań, czasu i tempa. Omówimy, jakiej pomocy potrzebujesz przy noclegach, przewodnikach i transferach.', tourismAction: 'Zobacz, jak planujemy podróże prywatne',
  healthTitle: 'Poradniki o turystyce medycznej', healthCopy: 'Przeczytaj, jak sprawdzić informacje o klinice, porównać pisemne wyceny i przygotować pytania o opiekę po powrocie. Decyzje medyczne podejmuj ze swoim lekarzem.', healthAction: 'Przeczytaj stronę informacyjną',
  healthGuide: { label: 'Wszystkie poradniki na ten temat', description: 'Ogólne informacje, które pomogą w przygotowaniach.', href: '/blog?topic=health', english: true },
  placesTitle: 'Od czego zacząć?', places: [
    { label: 'Stambuł', description: 'Dzielnice, muzea i spacery nad Bosforem.', href: '/destinations/istanbul', english: true },
    { label: 'Kapadocja', description: 'Doliny, skalne miasta i wybór miejsca na nocleg.', href: '/destinations/cappadocia', english: true },
    { label: 'Antalya', description: 'Stare miasto, wybrzeże i starożytne zabytki.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Najpierw jasność. Potem decyzja.', steps: [
    { title: 'Opowiedz o planach', copy: 'Napisz, po co jedziesz, jakie terminy wchodzą w grę i jakiej pomocy szukasz.' },
    { title: 'Ustalamy zakres', copy: 'Wyjaśniamy, czym może zająć się ITO, a co zostaje po Twojej stronie lub u innego usługodawcy.' },
    { title: 'Umowa na piśmie', copy: 'Zanim zacznie się płatna praca, sprawdzasz opłatę za usługę, jej zakres i osobne koszty usługodawców.' },
  ], processLink: 'Jak pracujemy i ile to kosztuje', aboutTitle: 'O ITO', aboutCopy: 'Poradniki, dzięki którym przygotujesz się samodzielnie, i osobiste planowanie, gdy potrzebujesz wsparcia.', aboutLink: 'Poznaj ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Co chcesz zaplanować?', contactCopy: 'Zapytaj o planowanie podróży prywatnej albo zadaj pytanie ogólne.', contactNote: 'W pierwszym zapytaniu nie przesyłaj informacji o zdrowiu, dokumentacji medycznej, dokumentów tożsamości ani danych płatniczych.',
  privateInterest: 'Planowanie podróży prywatnej', otherInterest: 'Pytanie ogólne', footerLabel: 'Informacje o ITO',
  footerLinks: [
    { label: 'Prywatność', href: '/privacy', english: true },
    { label: 'Regulamin', href: '/terms', english: true },
    { label: 'Dane firmy', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/pl', homeLabel: 'ITO. Itinerary of Türkiye, strona główna', navLabel: 'Stopka', legalLabel: 'Informacje prawne',
  groups: [
    { title: 'Poznaj Turcję', links: [{ label: 'The ITO List', href: '/pl/the-ito-list' }, { label: 'Poradniki i artykuły (po angielsku)', href: '/blog' }, { label: 'Wszystkie kierunki (po angielsku)', href: '/all-turkiye-destinations' }] },
    { title: 'Planuj z ITO', links: [{ label: 'Usługi', href: '/pl/services' }, { label: 'Kontakt', href: '/pl#contact' }] },
    { title: 'O ITO', links: [{ label: 'O nas (po angielsku)', href: '/about' }] },
  ],
  legal: [
    { label: 'Prywatność (po angielsku)', href: '/privacy', hrefLang: 'en' },
    { label: 'Regulamin (po angielsku)', href: '/terms', hrefLang: 'en' },
    { label: 'Dane firmy (po angielsku)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Usługi: planowanie prywatnych podróży po Turcji | Itinerary of Türkiye',
    description: 'Planowanie prywatnych podróży po Turcji według Twoich zainteresowań i terminów oraz praktyczne poradniki o przygotowaniu wyjazdu, także medycznego.',
  },
  eyebrow: 'Czym się zajmujemy',
  title: ['Nasze', 'usługi.'],
  lede: 'Indywidualne planowanie podróży prywatnych i praktyczne poradniki, które pomagają przygotować się do wizyty w Turcji.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Łodzie w porcie starego miasta Kaleiçi w Antalyi', caption: 'Port Kaleiçi, Antalya' },
  services: [
    {
      title: 'Planowanie podróży prywatnych',
      text: 'Układamy prywatną trasę według Twoich zainteresowań i terminów. Zakres pomocy przy noclegach, przewodnikach i transferach oraz stałą opłatę za wybrany poziom usługi ustalamy na piśmie, zanim zacznie się płatna praca.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Łodzie w zatoce koło miasta Kaş na Wybrzeżu Licyjskim', caption: 'Kaş, Wybrzeże Licyjskie' },
      href: '/pl#contact',
      action: 'Zapytaj o planowanie podróży',
      linksLabel: 'Powiązane artykuły (po angielsku)',
      links: [
        { label: 'Plan na siedem dni', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Kapadocja i balony', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Riwiera Turecka', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Stambuł na pierwszy raz', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Wiza i wjazd', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Poradniki o turystyce medycznej',
      text: 'Ogólne informacje o przygotowaniu wyjazdu na leczenie: co można sprawdzić w danych kliniki i jakie pytania warto wcześniej omówić ze swoim lekarzem. Nie udzielamy porad medycznych.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Pusty gabinet zabiegowy z biało-niebieską leżanką', caption: 'Zdjęcie poglądowe: gabinet zabiegowy' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Czytaj poradniki (po angielsku)',
      linksLabel: 'Powiązane artykuły',
      links: [{ label: 'Wszystkie artykuły na ten temat (po angielsku)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Opowiedz nam', 'o swojej podróży.'], text: 'Napisz, jaką prywatną podróż planujesz i jakiej pomocy potrzebujesz.', href: '/pl#contact', action: 'Wyślij zapytanie' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: kliniki, hotele, restauracje i transfery w Turcji', description: 'Kliniki przeszczepu włosów i stomatologiczne, hotele, restauracje i firmy transferowe w Turcji, sprawdzone według opublikowanych pytań. Przy każdej informacji podajemy, kto ją podaje.' },
  eyebrow: 'Przewodnik przygotowany na podstawie informacji publicznych',
  lede: 'Miejsca w Turcji, które sprawdziliśmy według tych samych opublikowanych pytań. Od żadnego z nich nie bierzemy pieniędzy. Każdy profil pokazuje, co mówi niezależne źródło, co miejsce mówi o sobie i czego jeszcze nie wiemy.',
  stats: { examined: 'Sprawdzone miejsca', published: 'Opublikowane profile', leftOut: 'Pominięte' },
  note: 'Ostatnia aktualizacja: {date}. Kolejność jest alfabetyczna. To nie jest ranking, a nic na tej stronie nie stanowi porady medycznej.',
  tiers: {
    list: { label: 'Na liście ITO', meaning: 'Każde pytanie wstępne zostało potwierdzone w źródle, które możemy wskazać.' },
    reviewed: { label: 'Przejrzane', meaning: 'Przeczytaliśmy publicznie dostępne informacje. Co najmniej jedno pytanie wstępne pozostaje otwarte.' },
  },
  categories: {
    hair: { label: 'Przeszczep włosów', lede: 'Chirurdzy i kliniki w Stambule, sprawdzeni według pięciu pytań.' },
    dental: { label: 'Stomatologia', lede: 'Kliniki stomatologiczne, sprawdzone według tych samych pięciu pytań.' },
    hotel: { label: 'Hotele', lede: 'Miejsca noclegowe, które wyróżniła już niezależna selekcja.' },
    restaurant: { label: 'Restauracje', lede: 'Restauracje z niezależnego przewodnika, ze sprawdzeniem, czy jadają tam mieszkańcy.' },
    transfer: { label: 'Transfery VIP', lede: 'Firmy transferowe, sprawdzone pod kątem zezwoleń i stałej ceny na piśmie.' },
  },
  profiles: 'Profile są napisane po angielsku.',
  leftOut: { title: 'Kogo pominęliśmy', text: 'Nie podajemy nazw miejsc, które pomijamy. Powód i liczbę publikujemy na stronie angielskiej.' },
  cta: { title: ['Chcesz, żebyśmy sprawdzili', 'miejsce dla Ciebie?'], text: 'Napisz, jaką klinikę, hotel lub firmę rozważasz i czego chcesz się dowiedzieć.', href: '/pl#contact', action: 'Wyślij zapytanie' },
  byline: 'Opracowanie: zespół redakcyjny ITO. ITO nie otrzymuje żadnych płatności od miejsc na tej stronie.',
};
