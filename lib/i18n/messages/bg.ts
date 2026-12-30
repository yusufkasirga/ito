// Bulgarian text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Bulgaria with the polite "вие".
// Not translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Планирайте', language: 'Език', navigation: 'Основна навигация', open: 'Отваряне на менюто', close: 'Затваряне на менюто', menu: 'Вашият път към Турция', search: 'Търсене в пътеводителите', guideTopics: 'Теми в блога и пътеводителите', help: 'Спешна помощ',
  contactHref: '/bg#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Частни пътувания', href: '/bg/services',
      description: 'Пътуване според вашите интереси, дати и предпочитано темпо.',
      overview: 'Как планираме частните пътувания',
      links: [
        { label: 'Разгледайте дестинациите', href: '/all-turkiye-destinations' },
        { label: 'Култура, кухня и преживявания', href: '/blog?topic=experiences' },
        { label: 'Преди пътуването', href: '/blog?topic=planning' },
        { label: 'Кога да пътувате', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Медицински туризъм', href: '/services/medical-tourism',
      description: 'Запознайте се с възможностите, подгответе въпросите си и организирайте пътуването около лечението.',
      overview: 'Прочетете пътеводителите',
      links: [
        { label: 'Как да проверите клиника и лекар', href: '/blog?topic=health&focus=verification' },
        { label: 'Разходи и писмени оферти', href: '/blog?topic=health&focus=costs' },
        { label: 'Възстановяване и организация на пътуването', href: '/blog?topic=health&focus=recovery' },
        { label: 'Права на пациента и поверителност', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Дестинации', href: '/all-turkiye-destinations',
      description: 'Намерете своята Турция: от няколко дни в града до спокоен бряг.',
      overview: 'Всички дестинации',
      links: [
        { label: 'Истанбул', href: '/destinations/istanbul' },
        { label: 'Кападокия', href: '/destinations/cappadocia' },
        { label: 'Ефес', href: '/destinations/ephesus' },
        { label: 'Анталия', href: '/destinations/antalya' },
        { label: 'Бодрум', href: '/destinations/bodrum' },
        { label: 'Сравнете дестинациите', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Пътеводители', href: '/blog',
      description: 'Практични отговори на въпросите, които възникват преди пътуване.',
      overview: 'Всички статии',
      links: [
        { label: 'Търсене в пътеводителите', href: '/blog#guide-search' },
        { label: 'Медицински туризъм', href: '/blog?topic=health' },
        { label: 'Дестинации и маршрути', href: '/blog?topic=destinations' },
        { label: 'Настаняване и преживявания', href: '/blog?topic=experiences' },
        { label: 'Преди пътуването', href: '/blog?topic=planning' },
        { label: 'Сезони и събития', href: '/blog?topic=seasons' },
        { label: 'Бизнес и живот в Турция', href: '/blog?topic=business' },
        { label: 'Спешна помощ', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'За ITO', href: '/about',
      description: 'Научете повече за ITO, за начина ни на работа и за редакционните ни принципи.',
      overview: 'Запознайте се с нас',
      links: [
        { label: 'Как работим и такса за услугата', href: '/how-we-work' },
        { label: 'Критерии за проверка на доставчиците', href: '/standard' },
        { label: 'Редакционна политика', href: '/editorial-policy' },
        { label: 'Данни за дружеството', href: '/legal-notice' },
        { label: 'Свържете се с ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Какво ви води в Турция?', 'Какво пътуване имате предвид?', 'Как да се свържем с вас?'],
  interest: 'Тема на запитването', interestPlaceholder: 'Изберете тема',
  interests: ['Планиране на частно пътуване', 'Общ въпрос'],
  unavailable: 'За тази услуга засега не приемаме онлайн заявки.',
  timeline: 'Кога бихте искали да пътувате?', timelinePlaceholder: 'Изберете приблизителен срок',
  timelines: ['До 2 седмици', 'След 2–4 седмици', 'След 1–2 месеца', 'След 2–3 месеца', 'След 3–6 месеца', 'След повече от 6 месеца', 'Все още не е решено'],
  optional: 'По избор',
  tripLabels: { groupSize: 'Брой пътуващи', destination: 'Места, които обмисляте', support: 'За какво ви е нужна помощ?' },
  destinations: ['Истанбул', 'Кападокия', 'Егейско крайбрежие', 'Средиземноморско крайбрежие', 'Няколко региона', 'Друг регион', 'Все още не е решено'],
  support: ['Маршрут', 'Варианти за настаняване', 'Варианти за транспорт', 'Планиране на цялото пътуване'],
  styles: ['Култура и градски живот', 'Кухня и местни преживявания', 'Крайбрежие и спокойно пътуване', 'Семейно пътуване'],
  stylesLabel: 'Какво бихте искали да откриете?',
  tripNote: 'Кое е най-важно за вас в това пътуване?',
  samples: {
    'istanbul-3-days': 'Въз основа на тридневния маршрут в Истанбул',
    'istanbul-food-days': 'Кулинарни дни в Истанбул',
    'kas-3-days': 'Три спокойни дни в Каш',
    'turkiye-5-days': 'Пет дни между Истанбул и Кападокия',
    'istanbul-car-free-family': 'Истанбул с деца, без кола',
  },
  removeSample: 'Премахване на примера',
  questionTitle: 'Какво бихте искали да попитате?',
  question: 'Вашият въпрос',
  questionHelp: `До ${QUESTION_LIMIT} знака. Не посочвайте здравна информация, номера на документи или данни за плащане.`,
  name: 'Вашето име', namePlaceholder: 'Име и фамилия', country: 'Държава', countryPlaceholder: 'България',
  contact: 'Предпочитан начин за връзка', contactPlaceholder: 'Изберете начин',
  contacts: ['Имейл', 'WhatsApp', 'Телефонно обаждане', 'Видеоразговор'],
  email: 'Имейл адрес', phone: 'Телефонен номер', phoneHelp: 'Напишете номера с кода на държавата, например +359 88 123 4567.',
  back: 'Назад', next: 'Напред →', send: 'Изпратете заявката', sending: 'Изпращане…', retry: 'Опитайте отново',
  errors: { select: 'Изберете една от възможностите.', required: 'Това поле е задължително.', email: 'Въведете валиден имейл адрес.', phone: 'Въведете валиден телефонен номер с + и кода на държавата.', question: 'Напишете кратко съобщение с обикновен текст.' },
  failure: 'Не успяхме да потвърдим получаването. Данните ви са запазени във формуляра. Можете да опитате отново или да пишете директно на ITO.',
  successTitle: 'Благодарим. Заявката ви е регистрирана.',
  successTrip: 'Екипът на ITO ще прегледа заявката и ще се свърже с вас, за да обсъдите маршрута и помощта, която ви е нужна при планирането.',
  successQuestion: 'Екипът на ITO ще прегледа въпроса ви.',
  successChannels: ['Ще ви отговорим по имейл.', 'Ще ви пишем в WhatsApp.', 'Ще ви се обадим на посочения номер.', 'Ще ви пишем по имейл, за да уговорим видеоразговор.'],
  whatsapp: 'Пишете ни в WhatsApp', directEmail: 'Пишете на ITO по имейл',
  safety: 'В първото съобщение не изпращайте медицински документи, снимки, документи за самоличност или данни за плащане.',
  privacy: 'Използваме тези данни, за да отговорим на заявката ви.', privacyLink: 'Политика за поверителност',
  step: 'Стъпка {step} от {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Попитайте ITO',
  title: 'Имате въпрос за пътуването си?',
  lede: 'Оставете данните си и човек от екипа на ITO ще ви отговори лично. Без ангажимент и без автоматични търговски обаждания.',
  points: ['Всяка заявка се чете от човек', 'Отговаряме по имейл, WhatsApp, телефон или видеоразговор', 'Независимо планиране: плащате ни вие, а не доставчиците'],
  trip: 'Планиране на частно пътуване', other: 'Общ въпрос',
};

export const home: HomeMessages = {
  meta: {
    title: 'Турция: пътеводители и планиране на частни пътувания | Itinerary of Türkiye',
    description: 'Разгледайте дестинациите в Турция, прочетете практични пътеводители за пътуване и медицински туризъм или планирайте частното си пътуване с независимия екип на ITO.',
  },
  skip: 'Към съдържанието', eyebrow: 'Вашият независим пътеводител за Турция',
  title: 'Открийте Турция добре подготвени.',
  intro: 'Сравнете дестинации, прочетете практични пътеводители или планирайте частното си пътуване с ITO.',
  photoAlt: 'Силуетът на Истанбул с минаретата на джамия под оранжево небе по залез', caption: 'Истанбул по залез',
  browse: 'Разкажете ни за пътуването си', browseHref: '#contact',
  moreGuides: 'Пътеводители и статии',
  essentialsTitle: 'Какво е добре да знаете преди пътуване',
  essentials: [
    { label: 'Виза и влизане', description: 'Какво се изисква за вашия паспорт', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'От летището до хотела', description: 'Транспорт от двете летища на Истанбул', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Бюджет за пътуването', description: 'Примерни разходи', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Къде да отседнете', description: 'Как да изберете подходящ район', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM карта и интернет', description: 'Връзка още при пристигането', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Спешна помощ', description: 'Спешен номер и официални институции', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Какво пътуване имате предвид?', planningIntro: 'При частните пътувания преди началото уговаряме писмено обхвата на работата и таксата за услугата. Разходите за други доставчици се посочват отделно.',
  tourismTitle: 'Частни пътувания', tourismCopy: 'Маршрут според вашите интереси, време и темпо. Заедно уточняваме каква помощ ви е нужна за настаняване, водачи и трансфери.', tourismAction: 'Как планираме частните пътувания',
  healthTitle: 'Пътеводители за медицински туризъм', healthCopy: 'Прочетете как да проверите данните на клиника, да сравните писмени оферти и да подготвите въпросите си за проследяването след завръщане. Медицинските решения се вземат заедно с вашия лекар.', healthAction: 'Прочетете информационната страница',
  healthGuide: { label: 'Всички пътеводители по темата', description: 'Обща информация, която ще ви помогне да се подготвите.', href: '/blog?topic=health', english: true },
  placesTitle: 'Откъде да започнете?', places: [
    { label: 'Истанбул', description: 'Квартали, музеи и разходки край Босфора.', href: '/destinations/istanbul', english: true },
    { label: 'Кападокия', description: 'Долини, скални градове и къде да отседнете.', href: '/destinations/cappadocia', english: true },
    { label: 'Анталия', description: 'Старият град, крайбрежието и античните обекти.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Първо яснота. После решение.', steps: [
    { title: 'Разкажете ни плановете си', copy: 'Посочете целта на пътуването, възможните дати и помощта, която търсите.' },
    { title: 'Уточняваме обхвата', copy: 'Изясняваме с какво може да се заеме ITO и какво остава за вас или за друг доставчик.' },
    { title: 'Писмена договорка', copy: 'Преди всяка платена работа виждате таксата за услугата, какво включва тя и отделните разходи за доставчици.' },
  ], processLink: 'Как работим и такса за услугата', aboutTitle: 'За ITO', aboutCopy: 'Пътеводители, когато се подготвяте сами, и лично планиране, когато искате някой да е до вас.', aboutLink: 'Научете повече за ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Какво искате да планирате?', contactCopy: 'Заявете планиране на частно пътуване или задайте общ въпрос.', contactNote: 'В първата заявка не изпращайте здравна информация, медицински документи, документи за самоличност или данни за плащане.',
  privateInterest: 'Планиране на частно пътуване', otherInterest: 'Общ въпрос', footerLabel: 'Информация за ITO',
  footerLinks: [
    { label: 'Поверителност', href: '/privacy', english: true },
    { label: 'Условия', href: '/terms', english: true },
    { label: 'Данни за дружеството', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/bg', homeLabel: 'ITO. Itinerary of Türkiye, начална страница', navLabel: 'Връзки в долната част', legalLabel: 'Правна информация',
  groups: [
    { title: 'Открийте Турция', links: [{ label: 'The ITO List', href: '/bg/the-ito-list' }, { label: 'Пътеводители и статии (на английски)', href: '/blog' }, { label: 'Всички дестинации (на английски)', href: '/all-turkiye-destinations' }] },
    { title: 'Планирайте с ITO', links: [{ label: 'Услуги', href: '/bg/services' }, { label: 'Контакт', href: '/bg#contact' }] },
    { title: 'За ITO', links: [{ label: 'Кои сме ние (на английски)', href: '/about' }] },
  ],
  legal: [
    { label: 'Поверителност (на английски)', href: '/privacy', hrefLang: 'en' },
    { label: 'Условия (на английски)', href: '/terms', hrefLang: 'en' },
    { label: 'Данни за дружеството (на английски)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Услуги: планиране на частни пътувания в Турция | Itinerary of Türkiye',
    description: 'Планиране на частни пътувания в Турция според вашите интереси и дати и практични пътеводители за подготовка на пътуване или на пътуване с цел лечение.',
  },
  eyebrow: 'Какво правим',
  title: ['Нашите', 'услуги.'],
  lede: 'Лично планиране на частни пътувания и практични пътеводители, които ви помагат да се подготвите за посещението си в Турция.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Лодки в пристанището на стария град Калеичи в Анталия', caption: 'Пристанището на Калеичи, Анталия' },
  services: [
    {
      title: 'Планиране на частни пътувания',
      text: 'Изготвяме частен маршрут според вашите интереси и дати. Обхватът на помощта за настаняване, водачи и трансфери, както и твърдата такса за избраното ниво на услугата се уговарят писмено преди всяка платена работа.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Лодки в залив край Каш на Ликийския бряг', caption: 'Каш, Ликийски бряг' },
      href: '/bg#contact',
      action: 'Заявете планиране на пътуването',
      linksLabel: 'Статии по темата (на английски)',
      links: [
        { label: 'Седемдневен маршрут', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Кападокия и балоните', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Турската ривиера', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Истанбул за първи път', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Виза и влизане', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Пътеводители за медицински туризъм',
      text: 'Обща информация за подготовка на пътуване с цел лечение: какво може да се провери за една клиника и кои въпроси е добре да обсъдите предварително с вашия лекар. Не предоставяме медицински консултации.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Празна манипулационна с бяло-синя кушетка', caption: 'Илюстративна снимка: манипулационна' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Прочетете пътеводителите (на английски)',
      linksLabel: 'Статии по темата',
      links: [{ label: 'Всички статии по темата (на английски)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Разкажете ни', 'за пътуването си.'], text: 'Разкажете ни какво частно пътуване имате предвид и каква помощ ви е нужна при планирането.', href: '/bg#contact', action: 'Изпратете заявката' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: клиники, хотели, ресторанти и трансфери в Турция', description: 'Клиники за трансплантация на коса и дентални клиники, хотели, ресторанти и трансферни фирми в Турция, проверени по публикувани въпроси. При всяко твърдение е посочено кой го прави.' },
  eyebrow: 'Пътеводител, изготвен от публично достъпна информация',
  lede: 'Места в Турция, които сме проверили по едни и същи публикувани въпроси. Не получаваме пари от нито едно от тях. Всеки профил показва какво казва независим източник, какво казва мястото за себе си и какво все още не знаем.',
  stats: { examined: 'Разгледани места', published: 'Публикувани профили', leftOut: 'Невключени' },
  note: 'Последна актуализация: {date}. Редът е азбучен. Това не е класация и нищо на тази страница не е медицински съвет.',
  tiers: {
    list: { label: 'В списъка на ITO', meaning: 'Всеки въпрос за включване е потвърден от източник, който можем да посочим.' },
    reviewed: { label: 'Прегледано', meaning: 'Прочетохме публично достъпната информация. Поне един въпрос за включване все още е отворен.' },
  },
  categories: {
    hair: { label: 'Трансплантация на коса', lede: 'Хирурзи и клиники в Истанбул, проверени по пет въпроса.' },
    dental: { label: 'Дентална медицина', lede: 'Дентални клиники, проверени по същите пет въпроса.' },
    hotel: { label: 'Хотели', lede: 'Места за настаняване, които вече са отличени от независима селекция.' },
    restaurant: { label: 'Ресторанти', lede: 'Ресторанти от независим пътеводител, с проверка дали там се хранят и местните хора.' },
    transfer: { label: 'VIP трансфери', lede: 'Трансферни фирми, проверени за разрешителни и фиксирана писмена цена.' },
  },
  profiles: 'Профилите са написани на английски.',
  leftOut: { title: 'Кого не включихме', text: 'Не назоваваме местата, които не включваме. Причината и броя публикуваме на английската страница.' },
  cta: { title: ['Искате ли да проверим', 'място за вас?'], text: 'Пишете ни коя клиника, хотел или фирма обмисляте и какво искате да разберете.', href: '/bg#contact', action: 'Изпратете заявката' },
  byline: 'Проучването е на редакционния екип на ITO. ITO не получава плащане от нито едно място на тази страница.',
};
