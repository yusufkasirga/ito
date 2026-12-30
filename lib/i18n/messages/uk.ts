// Ukrainian text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts
//
// Written for readers in Ukraine with the polite "ви".
// Not translated line by line. Guides are still English, so their links carry
// `english: true`.

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages, ServicesMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Спланувати', language: 'Мова', navigation: 'Основна навігація', open: 'Відкрити меню', close: 'Закрити меню', menu: 'Ваш шлях до Туреччини', search: 'Пошук у путівниках', guideTopics: 'Теми блогу та путівників', help: 'Термінова допомога',
  contactHref: '/uk#contact',
  searchHref: '/blog#guide-search',
  groups: [
    {
      id: 'private', label: 'Приватні подорожі', href: '/uk/services',
      description: 'Подорож, складена за вашими інтересами, датами та зручним для вас темпом.',
      overview: 'Як ми плануємо приватні подорожі',
      links: [
        { label: 'Оберіть напрямок', href: '/all-turkiye-destinations' },
        { label: 'Культура, кухня та враження', href: '/blog?topic=experiences' },
        { label: 'Перед поїздкою', href: '/blog?topic=planning' },
        { label: 'Коли їхати', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Медичний туризм', href: '/services/medical-tourism',
      description: 'Дізнайтеся про можливості, підготуйте запитання й сплануйте поїздку навколо лікування.',
      overview: 'Читати путівники',
      links: [
        { label: 'Як перевірити клініку та лікаря', href: '/blog?topic=health&focus=verification' },
        { label: 'Вартість і письмові пропозиції', href: '/blog?topic=health&focus=costs' },
        { label: 'Відновлення та організація поїздки', href: '/blog?topic=health&focus=recovery' },
        { label: 'Права пацієнта й конфіденційність', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Напрямки', href: '/all-turkiye-destinations',
      description: 'Знайдіть свою Туреччину: від кількох днів у місті до тихого узбережжя.',
      overview: 'Усі напрямки',
      links: [
        { label: 'Стамбул', href: '/destinations/istanbul' },
        { label: 'Каппадокія', href: '/destinations/cappadocia' },
        { label: 'Ефес', href: '/destinations/ephesus' },
        { label: 'Анталія', href: '/destinations/antalya' },
        { label: 'Бодрум', href: '/destinations/bodrum' },
        { label: 'Порівняти напрямки', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Блог і путівники', href: '/blog',
      description: 'Практичні відповіді на запитання, які виникають перед поїздкою.',
      overview: 'Усі статті',
      links: [
        { label: 'Пошук у путівниках', href: '/blog#guide-search' },
        { label: 'Медичний туризм', href: '/blog?topic=health' },
        { label: 'Напрямки та маршрути', href: '/blog?topic=destinations' },
        { label: 'Житло та враження', href: '/blog?topic=experiences' },
        { label: 'Перед поїздкою', href: '/blog?topic=planning' },
        { label: 'Сезони та події', href: '/blog?topic=seasons' },
        { label: 'Бізнес і життя в Туреччині', href: '/blog?topic=business' },
        { label: 'Термінова допомога', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Про ITO', href: '/about',
      description: 'Дізнайтеся про ITO, про те, як ми працюємо, і про наші редакційні принципи.',
      overview: 'Познайомитися з нами',
      links: [
        { label: 'Як ми працюємо і вартість послуги', href: '/how-we-work' },
        { label: 'Критерії перевірки постачальників', href: '/standard' },
        { label: 'Редакційна політика', href: '/editorial-policy' },
        { label: 'Відомості про компанію', href: '/legal-notice' },
        { label: 'Зв’язатися з ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Що приводить вас до Туреччини?', 'Яку подорож ви задумали?', 'Як із вами зв’язатися?'],
  interest: 'Тема звернення', interestPlaceholder: 'Оберіть тему',
  interests: ['Планування приватної подорожі', 'Загальне запитання'],
  unavailable: 'Онлайн-заявки на цю послугу поки що не приймаються.',
  timeline: 'Коли ви хотіли б поїхати?', timelinePlaceholder: 'Оберіть приблизний термін',
  timelines: ['Протягом 2 тижнів', 'Через 2–4 тижні', 'Через 1–2 місяці', 'Через 2–3 місяці', 'Через 3–6 місяців', 'Більш ніж через 6 місяців', 'Ще не вирішено'],
  optional: 'Необов’язково',
  tripLabels: { groupSize: 'Кількість мандрівників', destination: 'Місця, які ви розглядаєте', support: 'Із чим вам потрібна допомога?' },
  destinations: ['Стамбул', 'Каппадокія', 'Егейське узбережжя', 'Середземноморське узбережжя', 'Кілька регіонів', 'Інший регіон', 'Ще не вирішено'],
  support: ['Маршрут', 'Варіанти житла', 'Варіанти транспорту', 'Планування всієї подорожі'],
  styles: ['Культура та міське життя', 'Кухня та місцеві враження', 'Узбережжя й неспішна подорож', 'Сімейна подорож'],
  stylesLabel: 'Що ви хотіли б побачити?',
  tripNote: 'Що для вас найважливіше в цій подорожі?',
  samples: {
    'istanbul-3-days': 'На основі триденного маршруту Стамбулом',
    'istanbul-food-days': 'Гастрономічні дні у Стамбулі',
    'kas-3-days': 'Три спокійні дні в Каші',
    'turkiye-5-days': 'П’ять днів: Стамбул і Каппадокія',
    'istanbul-car-free-family': 'Стамбул із дітьми без авто',
  },
  removeSample: 'Прибрати приклад',
  questionTitle: 'Про що ви хотіли б запитати?',
  question: 'Ваше запитання',
  questionHelp: `До ${QUESTION_LIMIT} символів. Не вказуйте відомостей про здоров’я, номерів документів і платіжних даних.`,
  name: 'Ваше ім’я', namePlaceholder: 'Ім’я та прізвище', country: 'Країна', countryPlaceholder: 'Україна, Польща…',
  contact: 'Зручний спосіб зв’язку', contactPlaceholder: 'Оберіть спосіб',
  contacts: ['Електронна пошта', 'WhatsApp', 'Телефонний дзвінок', 'Відеодзвінок'],
  email: 'Адреса електронної пошти', phone: 'Номер телефону', phoneHelp: 'Вкажіть номер із кодом країни, наприклад +380 67 123 45 67.',
  back: 'Назад', next: 'Далі →', send: 'Надіслати заявку', sending: 'Надсилаємо…', retry: 'Спробувати ще раз',
  errors: { select: 'Оберіть один із варіантів.', required: 'Це поле обов’язкове.', email: 'Вкажіть дійсну адресу електронної пошти.', phone: 'Вкажіть дійсний номер телефону з + і кодом країни.', question: 'Напишіть коротке повідомлення простим текстом.' },
  failure: 'Нам не вдалося підтвердити отримання. Ваші дані збережено у формі. Спробуйте ще раз або напишіть ITO напряму.',
  successTitle: 'Дякуємо. Вашу заявку зареєстровано.',
  successTrip: 'Команда ITO розгляне заявку й зв’яжеться з вами, щоб обговорити маршрут і допомогу, потрібну для планування.',
  successQuestion: 'Команда ITO розгляне ваше запитання.',
  successChannels: ['Ми відповімо електронною поштою.', 'Ми напишемо вам у WhatsApp.', 'Ми зателефонуємо на вказаний номер.', 'Ми напишемо вам електронною поштою, щоб домовитися про відеодзвінок.'],
  whatsapp: 'Написати нам у WhatsApp', directEmail: 'Написати ITO електронною поштою',
  safety: 'У першому повідомленні не надсилайте медичних висновків, фотографій, документів, що посвідчують особу, і платіжних даних.',
  privacy: 'Ми використовуємо ці дані, щоб відповісти на вашу заявку.', privacyLink: 'Політика конфіденційності',
  step: 'Крок {step} із {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Запитайте ITO',
  title: 'Маєте запитання щодо поїздки?',
  lede: 'Залиште свої контакти, і вам особисто відповість хтось із команди ITO. Без зобов’язань і без автоматичних рекламних дзвінків.',
  points: ['Кожну заявку читає людина', 'Відповідаємо електронною поштою, у WhatsApp, телефоном або відеодзвінком', 'Незалежне планування: нам платите ви, а не постачальники'],
  trip: 'Планування приватної подорожі', other: 'Загальне запитання',
};

export const home: HomeMessages = {
  meta: {
    title: 'Туреччина: путівники та планування приватних подорожей | Itinerary of Türkiye',
    description: 'Обирайте напрямки Туреччини, читайте практичні путівники про подорожі та медичний туризм або плануйте приватну подорож із незалежною командою ITO.',
  },
  skip: 'Перейти до вмісту', eyebrow: 'Ваш незалежний путівник Туреччиною',
  title: 'Відкрийте Туреччину, добре підготувавшись.',
  intro: 'Порівнюйте напрямки, читайте практичні путівники або плануйте приватну подорож разом з ITO.',
  photoAlt: 'Обриси Стамбула з мінаретами мечеті під помаранчевим небом на заході сонця', caption: 'Стамбул на заході сонця',
  browse: 'Розкажіть про свою подорож', browseHref: '#contact',
  moreGuides: 'Путівники та статті',
  essentialsTitle: 'Що варто знати перед поїздкою',
  essentials: [
    { label: 'Віза та в’їзд', description: 'Що потрібно для вашого паспорта', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'З аеропорту до готелю', description: 'Як дістатися з аеропортів Стамбула', href: '/blog/istanbul-airport-transfer', english: true },
    { label: 'Бюджет поїздки', description: 'Приклад витрат', href: '/blog/turkey-trip-cost-2026', english: true },
    { label: 'Де зупинитися', description: 'Як обрати відповідний район', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM-картка та інтернет', description: 'Зв’язок одразу після прильоту', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Термінова допомога', description: 'Номер екстреної служби та офіційні установи', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Яку подорож ви задумали?', planningIntro: 'Для приватних подорожей ми до початку роботи письмово узгоджуємо обсяг роботи й вартість послуги. Витрати на інших постачальників зазначаються окремо.',
  tourismTitle: 'Приватні подорожі', tourismCopy: 'Маршрут за вашими інтересами, часом і темпом. Разом визначаємо, яка допомога потрібна з житлом, гідами та трансферами.', tourismAction: 'Як ми плануємо приватні подорожі',
  healthTitle: 'Путівники з медичного туризму', healthCopy: 'Прочитайте, як перевірити відомості про клініку, порівняти письмові пропозиції та підготувати запитання про спостереження після повернення. Медичні рішення ухвалюють разом із вашим лікарем.', healthAction: 'Читати довідкову сторінку',
  healthGuide: { label: 'Усі путівники на цю тему', description: 'Загальна інформація, яка допоможе підготуватися.', href: '/blog?topic=health', english: true },
  placesTitle: 'З чого почати?', places: [
    { label: 'Стамбул', description: 'Райони, музеї та прогулянки вздовж Босфору.', href: '/destinations/istanbul', english: true },
    { label: 'Каппадокія', description: 'Долини, скельні міста й де зупинитися.', href: '/destinations/cappadocia', english: true },
    { label: 'Анталія', description: 'Старе місто, узбережжя та античні пам’ятки.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Спершу ясність. Потім рішення.', steps: [
    { title: 'Розкажіть про свої плани', copy: 'Вкажіть мету поїздки, можливі дати й допомогу, яку шукаєте.' },
    { title: 'Узгоджуємо обсяг', copy: 'Пояснюємо, що може взяти на себе ITO, а що залишається за вами або іншим постачальником.' },
    { title: 'Письмова домовленість', copy: 'До початку будь-якої платної роботи ви бачите вартість послуги, що до неї входить, і окремі витрати на постачальників.' },
  ], processLink: 'Як ми працюємо і вартість послуги', aboutTitle: 'Про ITO', aboutCopy: 'Путівники, щоб підготуватися самостійно, і особисте планування, коли потрібен супровід.', aboutLink: 'Дізнатися про ITO', aboutHref: '/about', aboutEnglish: true,
  contactTitle: 'Що ви хочете спланувати?', contactCopy: 'Замовте планування приватної подорожі або поставте загальне запитання.', contactNote: 'У першій заявці не надсилайте відомостей про здоров’я, медичних документів, документів, що посвідчують особу, і платіжних даних.',
  privateInterest: 'Планування приватної подорожі', otherInterest: 'Загальне запитання', footerLabel: 'Інформація про ITO',
  footerLinks: [
    { label: 'Конфіденційність', href: '/privacy', english: true },
    { label: 'Умови', href: '/terms', english: true },
    { label: 'Відомості про компанію', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/uk', homeLabel: 'ITO. Itinerary of Türkiye, головна сторінка', navLabel: 'Посилання внизу сторінки', legalLabel: 'Правова інформація',
  groups: [
    { title: 'Відкрийте Туреччину', links: [{ label: 'The ITO List', href: '/uk/the-ito-list' }, { label: 'Путівники та статті (англійською)', href: '/blog' }, { label: 'Усі напрямки (англійською)', href: '/all-turkiye-destinations' }] },
    { title: 'Плануйте з ITO', links: [{ label: 'Послуги', href: '/uk/services' }, { label: 'Контакти', href: '/uk#contact' }] },
    { title: 'Про ITO', links: [{ label: 'Хто ми (англійською)', href: '/about' }] },
  ],
  legal: [
    { label: 'Конфіденційність (англійською)', href: '/privacy', hrefLang: 'en' },
    { label: 'Умови (англійською)', href: '/terms', hrefLang: 'en' },
    { label: 'Відомості про компанію (англійською)', href: '/legal-notice', hrefLang: 'en' },
  ],
};

export const services: ServicesMessages = {
  meta: {
    title: 'Послуги: планування приватних подорожей Туреччиною | Itinerary of Türkiye',
    description: 'Планування приватних подорожей Туреччиною за вашими інтересами й датами та практичні путівники для підготовки до поїздки чи медичної подорожі.',
  },
  eyebrow: 'Що ми робимо',
  title: ['Наші', 'послуги.'],
  lede: 'Особисте планування приватних подорожей і практичні путівники, які допоможуть підготуватися до поїздки в Туреччину.',
  heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Човни в гавані старого міста Калеїчі в Анталії', caption: 'Гавань Калеїчі, Анталія' },
  services: [
    {
      title: 'Планування приватних подорожей',
      text: 'Ми складаємо приватний маршрут за вашими інтересами й датами. Обсяг допомоги з житлом, гідами та трансферами, а також фіксована плата за обраний рівень обслуговування узгоджуються письмово до початку будь-якої платної роботи.',
      photo: { src: '/images/dest/kas.jpg', alt: 'Човни в бухті поблизу Каша на Лікійському узбережжі', caption: 'Каш, Лікійське узбережжя' },
      href: '/uk#contact',
      action: 'Замовити планування подорожі',
      linksLabel: 'Статті на цю тему (англійською)',
      links: [
        { label: 'Маршрут на сім днів', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
        { label: 'Каппадокія та повітряні кулі', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
        { label: 'Турецька Рив’єра', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
        { label: 'Стамбул уперше', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
        { label: 'Віза та в’їзд', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
      ],
    },
    {
      title: 'Путівники з медичного туризму',
      text: 'Загальна інформація для підготовки до медичної поїздки: що можна перевірити про клініку і які запитання варто заздалегідь обговорити зі своїм лікарем. Ми не надаємо медичних консультацій.',
      photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Порожній процедурний кабінет із біло-синьою кушеткою', caption: 'Ілюстративне фото: процедурний кабінет' },
      href: '/services/medical-tourism',
      hrefLang: 'en',
      action: 'Читати путівники (англійською)',
      linksLabel: 'Статті на цю тему',
      links: [{ label: 'Усі статті на цю тему (англійською)', href: '/blog?topic=health', hrefLang: 'en' }],
    },
  ],
  cta: { title: ['Розкажіть', 'про свою подорож.'], text: 'Розкажіть, яку приватну подорож ви задумали і яка допомога потрібна вам у плануванні.', href: '/uk#contact', action: 'Надіслати заявку' },
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: клініки, готелі, ресторани й трансфери в Туреччині', description: 'Клініки пересадки волосся та стоматології, готелі, ресторани й трансферні компанії в Туреччині, перевірені за опублікованими запитаннями. Для кожного твердження вказано, хто його зробив.' },
  eyebrow: 'Довідник, складений із відкритих джерел',
  lede: 'Місця в Туреччині, які ми перевірили за тими самими опублікованими запитаннями. Ми не беремо грошей із жодного з них. У кожному профілі видно, що каже незалежне джерело, що місце повідомляє про себе і чого ми поки не знаємо.',
  stats: { examined: 'Вивчено місць', published: 'Опубліковано профілів', leftOut: 'Не включено' },
  note: 'Оновлено {date}. Порядок алфавітний. Це не рейтинг, і ніщо на цій сторінці не є медичною порадою.',
  tiers: {
    list: { label: 'У списку ITO', meaning: 'Відповідь на кожне вступне запитання підтверджено джерелом, на яке ми можемо послатися.' },
    reviewed: { label: 'Вивчено', meaning: 'Ми прочитали відкриті відомості. Щонайменше одне вступне запитання ще залишається без підтвердження.' },
  },
  categories: {
    hair: { label: 'Пересадка волосся', lede: 'Хірурги та клініки Стамбула, перевірені за п’ятьма запитаннями.' },
    dental: { label: 'Стоматологія', lede: 'Стоматологічні клініки, перевірені за тими самими п’ятьма запитаннями.' },
    hotel: { label: 'Готелі', lede: 'Готелі, які вже відзначив незалежний довідник.' },
    restaurant: { label: 'Ресторани', lede: 'Ресторани з незалежного гіда, з перевіркою, чи їдять там місцеві жителі.' },
    transfer: { label: 'VIP-трансфери', lede: 'Трансферні компанії, перевірені на наявність дозволів і фіксованої письмової ціни.' },
  },
  profiles: 'Профілі написано англійською мовою.',
  leftOut: { title: 'Кого ми не включили', text: 'Ми не називаємо місць, які не включили. Причину й кількість ми публікуємо на англійській сторінці.' },
  cta: { title: ['Хочете, щоб ми', 'перевірили місце для вас?'], text: 'Напишіть, яку клініку, готель чи компанію ви розглядаєте і що хочете дізнатися.', href: '/uk#contact', action: 'Надіслати заявку' },
  byline: 'Матеріал підготувала редакція ITO. ITO не отримує оплати від жодного місця на цій сторінці.',
};
