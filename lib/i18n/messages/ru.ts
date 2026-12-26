// Russian text of the shared parts of the site: menu, enquiry form, enquiry block, home page.
// Shape and field notes: lib/i18n/messages/types.ts

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, FooterMessages, HeaderMessages, HomeMessages, LeadFormMessages, ListMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Спланировать визит', contactHref: '/ru#contact', language: 'Язык', navigation: 'Основная навигация', open: 'Открыть меню', close: 'Закрыть меню', menu: 'Ваш путь в Турцию', search: 'Поиск путеводителей', guideTopics: 'Темы блога и путеводителей', help: 'Экстренная помощь',
  groups: [
    {
      id: 'private', label: 'Частные поездки', href: '/services/tourism',
      description: 'Поездка с учётом ваших интересов, времени и ритма.',
      overview: 'О частных поездках',
      links: [
        { label: 'Куда поехать', href: '/all-turkiye-destinations' },
        { label: 'Культура, кухня и впечатления', href: '/blog?topic=experiences' },
        { label: 'Перед поездкой', href: '/blog?topic=planning' },
        { label: 'Когда ехать', href: '/blog?topic=seasons' },
      ],
    },
    {
      id: 'health', label: 'Медицинский туризм', href: '/services/medical-tourism',
      description: 'Разберитесь в вариантах, подготовьте вопросы и спланируйте поездку на лечение.',
      overview: 'Открыть путеводители',
      links: [
        { label: 'Проверка клиники и специалиста', href: '/blog?topic=health&focus=verification' },
        { label: 'Расходы и письменные сметы', href: '/blog?topic=health&focus=costs' },
        { label: 'Восстановление и планирование', href: '/blog?topic=health&focus=recovery' },
        { label: 'Права пациента и конфиденциальность', href: '/blog?topic=health&focus=rights' },
      ],
    },
    {
      id: 'destinations', label: 'Направления', href: '/all-turkiye-destinations',
      description: 'Найдите свою Турцию: от городских прогулок до спокойного побережья.',
      overview: 'Все направления',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Каппадокия', href: '/destinations/cappadocia' },
        { label: 'Эфес', href: '/destinations/ephesus' },
        { label: 'Анталья', href: '/destinations/antalya' },
        { label: 'Бодрум', href: '/destinations/bodrum' },
        { label: 'Сравнить направления', href: '/destinations/compare' },
      ],
    },
    {
      id: 'guides', label: 'Блог', href: '/ru/blog',
      description: 'Полезные ответы для решений, которые вы принимаете до поездки.',
      overview: 'Все статьи блога',
      links: [
        { label: 'Поиск путеводителей', href: '/ru/blog#guide-search' },
        { label: 'Поездки на лечение', href: '/blog?topic=health' },
        { label: 'Направления и маршруты', href: '/blog?topic=destinations' },
        { label: 'Проживание и впечатления', href: '/blog?topic=experiences' },
        { label: 'Перед поездкой', href: '/blog?topic=planning' },
        { label: 'Сезоны и события', href: '/blog?topic=seasons' },
        { label: 'Бизнес и жизнь в Турции', href: '/blog?topic=business' },
        { label: 'Экстренная помощь', href: '/urgent-help' },
      ],
    },
    {
      id: 'about', label: 'Об ITO', href: '/ru/about',
      description: 'Узнайте об ITO, порядке работы и принципах наших публикаций.',
      overview: 'Знакомство с ITO',
      links: [
        { label: 'Как работает ITO и стоимость услуг', href: '/how-we-work' },
        { label: 'Критерии проверки поставщиков', href: '/standard' },
        { label: 'Редакционная политика', href: '/editorial-policy' },
        { label: 'Информация о компании', href: '/legal-notice' },
        { label: 'Связаться с ITO', href: '/contact' },
      ],
    },
  ],
};

export const leadForm: LeadFormMessages = {
  titles: ['Что привело вас в Турцию?', 'Какую поездку вы планируете?', 'Как с вами связаться?'],
  interest: 'Что вас интересует', interestPlaceholder: 'Выберите направление',
  interests: ['Планирование частной поездки', 'Общий вопрос'],
  unavailable: 'Онлайн-заявки на эту услугу недоступны.',
  timeline: 'Желаемые сроки', timelinePlaceholder: 'Выберите сроки',
  timelines: ['В течение 2 недель', 'Через 2–4 недели', 'Через 1–2 месяца', 'Через 2–3 месяца', 'Через 3–6 месяцев', 'Более чем через 6 месяцев', 'Пока не решили'],
  optional: 'Необязательно',
  tripLabels: { groupSize: 'Количество путешественников', destination: 'Какие места вы рассматриваете?', support: 'С чем вам нужна помощь?' },
  destinations: ['Стамбул', 'Каппадокия', 'Эгейское побережье', 'Средиземноморское побережье', 'Несколько регионов', 'Другой регион', 'Пока не решили'],
  support: ['Маршрут', 'Выбор жилья', 'Варианты транспорта', 'Планирование всей поездки'],
  styles: ['Культура и городская жизнь', 'Гастрономия и местные традиции', 'Побережье и неспешный отдых', 'Семейное путешествие'],
  stylesLabel: 'Что вам хотелось бы открыть для себя?',
  tripNote: 'Что для вас важнее всего в этой поездке?',
  samples: {
    'istanbul-3-days': 'На основе трёхдневного маршрута по Стамбулу',
    'istanbul-food-days': 'Гастрономические дни в Стамбуле',
    'kas-3-days': 'Три неспешных дня в Каше',
    'turkiye-5-days': 'Пять дней в Стамбуле и Каппадокии',
    'istanbul-car-free-family': 'Стамбул с детьми без автомобиля',
  },
  removeSample: 'Убрать пример',
  questionTitle: 'Что вы хотите спросить?',
  question: 'Ваш вопрос',
  questionHelp: `До ${QUESTION_LIMIT} символов. Не указывайте сведения о здоровье, номера документов и платёжные данные.`,
  name: 'Ваше имя', namePlaceholder: 'Полное имя', country: 'Страна', countryPlaceholder: 'Россия, Казахстан, ОАЭ…',
  contact: 'Предпочтительный способ связи', contactPlaceholder: 'Выберите способ связи',
  contacts: ['Электронная почта', 'WhatsApp', 'Телефонный звонок', 'Видеовстреча'],
  email: 'Электронная почта', phone: 'Номер телефона', phoneHelp: 'Укажите код страны, например +7 999 1234567.',
  back: 'Назад', next: 'Продолжить →', send: 'Отправить заявку', sending: 'Отправляем…', retry: 'Попробовать снова',
  errors: { select: 'Выберите один из вариантов.', required: 'Обязательное поле.', email: 'Введите действительный адрес электронной почты.', phone: 'Введите действительный номер телефона с + и кодом страны.', question: 'Введите короткое сообщение обычным текстом.' },
  failure: 'Не удалось подтвердить получение заявки. Ваши данные остались в форме. Вы можете попробовать снова или связаться с ITO напрямую.',
  successTitle: 'Спасибо. Ваша заявка зарегистрирована.',
  successTrip: 'Команда ITO рассмотрит заявку и обсудит с вами маршрут и необходимую помощь в планировании.',
  successQuestion: 'Команда ITO рассмотрит ваш вопрос.',
  successChannels: ['Мы ответим по электронной почте.', 'Мы напишем вам в WhatsApp.', 'Мы позвоним по указанному номеру.', 'Мы свяжемся с вами по электронной почте, чтобы назначить видеозвонок.'],
  whatsapp: 'Написать в WhatsApp', directEmail: 'Написать в ITO по электронной почте',
  safety: 'Пожалуйста, не включайте в первое сообщение медицинские заключения, фотографии, удостоверения личности и платёжные данные.',
  privacy: 'Мы используем эти данные, чтобы ответить на вашу заявку.', privacyLink: 'Политика конфиденциальности',
  step: 'Шаг {step} из {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Спросите ITO',
  title: 'Есть вопрос о поездке?',
  lede: 'Оставьте свои данные, и сотрудник ITO ответит вам лично. Без обязательств и без автоматических звонков.',
  points: ['Каждую заявку читает живой человек', 'Ответ по почте, в WhatsApp, по телефону или видео', 'Независимое планирование: платите вы, а не поставщики'],
  trip: 'Планирование частной поездки', other: 'Общий вопрос',
};

export const home: HomeMessages = {
  skip: 'Перейти к содержанию', eyebrow: 'Независимый путеводитель по Турции',
  title: 'Откройте Турцию. Подготовьтесь к поездке.',
  intro: 'Сравните направления, прочитайте практические путеводители или спланируйте частную поездку с ITO.',
  photoAlt: 'Минареты и городской пейзаж Стамбула на фоне оранжевого закатного неба', caption: 'Вечерний Стамбул',
  browse: 'Читать путеводители на русском', browseHref: '/ru/blog', searchLabel: 'Поиск по русскоязычным путеводителям',
  searchHelp: 'Введите город или тему. Больше справочных материалов доступно на английском.', searchButton: 'Найти', searchPlaceholder: 'Например, Стамбул', moreGuides: 'Путеводители на английском',
  essentialsTitle: 'Что проверить перед поездкой', essentials: [
    { label: 'Виза и въезд', description: 'Документы и подготовка к въезду', href: '/blog/turkey-visa-requirements-2026', english: true },
    { label: 'Транспорт в Стамбуле', description: 'Метро, трамваи и паромы', href: '/blog/istanbul-public-transport-guide', english: true },
    { label: 'Бюджет поездки', description: 'Материалы о расходах и бюджете', href: '/blog?q=budget', english: true },
    { label: 'Где остановиться', description: 'Выбор места проживания', href: '/blog?q=where+to+stay', english: true },
    { label: 'SIM и интернет', description: 'Связь после прибытия', href: '/blog/turkiye-mobile-data-sim-esim-visitors', english: true },
    { label: 'Экстренная помощь', description: 'Экстренный номер и официальные контакты', href: '/urgent-help', english: true },
  ],
  planningTitle: 'Какую поездку вы планируете?', planningIntro: 'Объём и стоимость планирования частной поездки согласуются письменно до начала работы. Расходы на услуги других поставщиков указываются отдельно.',
  tourismTitle: 'Частные путешествия', tourismCopy: 'Маршрут с учётом ваших интересов, времени и темпа. Обсудим, нужна ли помощь с размещением, гидами или трансферами.', tourismAction: 'О планировании путешествия',
  healthTitle: 'Материалы о поездках на лечение', healthCopy: 'Почитайте, как проверить сведения о клинике, сравнить письменные предложения и подготовить вопросы о наблюдении после поездки. Медицинские решения обсуждайте с лечащим специалистом.', healthAction: 'Читать справочные материалы',
  healthGuide: { label: 'Смотреть все материалы по теме', description: 'Почитайте общие рекомендации по подготовке.', href: '/blog?topic=health', english: true },
  placesTitle: 'С чего начать знакомство.', places: [
    { label: 'Стамбул', description: 'Районы, музеи и прогулки у Босфора.', href: '/destinations/istanbul', english: true },
    { label: 'Каппадокия', description: 'Долины, скальные города и выбор места для проживания.', href: '/destinations/cappadocia', english: true },
    { label: 'Анталья', description: 'Старый город, побережье и древние памятники.', href: '/destinations/antalya', english: true },
  ],
  processTitle: 'Сначала ясность. Затем решение.', steps: [
    { title: 'Расскажите о планах', copy: 'Укажите цель поездки, возможные даты и помощь, которую вы ищете.' },
    { title: 'Обсудите объём работы', copy: 'Определим, что может координировать ITO, а что остаётся за вами или другим поставщиком.' },
    { title: 'Согласуйте письменно', copy: 'До начала платной работы проверьте стоимость услуг ITO, состав работы и отдельные расходы поставщиков.' },
  ], processLink: 'Порядок работы и стоимость услуг', aboutTitle: 'Об ITO', aboutCopy: 'Путеводители для самостоятельной подготовки и личная помощь в планировании, когда она нужна.', aboutLink: 'Познакомиться с ITO', aboutHref: '/ru/about',
  contactTitle: 'Что вы хотите спланировать?', contactCopy: 'Запросите помощь с частной поездкой или задайте общий вопрос.', contactNote: 'В первом обращении не отправляйте сведения о здоровье, медицинские документы, удостоверения личности или платёжные данные.',
  privateInterest: 'Планирование частной поездки', otherInterest: 'Общий вопрос', footerLabel: 'Информация об ITO',
  footerLinks: [
    { label: 'Конфиденциальность', href: '/privacy', english: true },
    { label: 'Условия', href: '/terms', english: true },
    { label: 'Информация о компании', href: '/legal-notice', english: true },
  ],
};

export const footer: FooterMessages = {
  home: '/ru', homeLabel: 'ITO. Itinerary of Türkiye, главная', navLabel: 'Нижнее меню', legalLabel: 'Правовая информация',
  groups: [
    { title: 'О Турции', links: [{ label: 'The ITO List', href: '/ru/the-ito-list' }, { label: 'Статьи', href: '/ru/blog' }, { label: 'Другие темы поездок', href: '/ru/future-services' }] },
    { title: 'Планирование с ITO', links: [{ label: 'Услуги', href: '/ru/services' }, { label: 'Контакты', href: '/ru#contact' }] },
    { title: 'Об ITO', links: [{ label: 'О нас', href: '/ru/about' }] },
  ],
  legal: [{ label: 'Конфиденциальность (на английском)', href: '/privacy', hrefLang: 'en' }, { label: 'Условия (на английском)', href: '/terms', hrefLang: 'en' }, { label: 'Информация о компании (на английском)', href: '/legal-notice', hrefLang: 'en' }],
};

export const itoList: ListMessages = {
  meta: { title: 'The ITO List: клиники, отели, рестораны и трансферы в Турции', description: 'Клиники пересадки волос и стоматологии, отели, рестораны и трансферные компании в Турции, проверенные по опубликованным вопросам. У каждого утверждения указано, кто его сделал.' },
  eyebrow: 'Справочник, составленный по открытым источникам',
  lede: 'Места в Турции, которые мы проверили по одним и тем же опубликованным вопросам. Мы не берём денег ни с одного из них. В каждом профиле видно, что говорит независимый источник, что место сообщает о себе и чего мы пока не знаем.',
  stats: { examined: 'Изучено мест', published: 'Опубликовано профилей', leftOut: 'Не включено' },
  note: 'Обновлено {date}. Порядок алфавитный. Это не рейтинг, и ничто на этой странице не является медицинской рекомендацией.',
  tiers: {
    list: { label: 'В списке ITO', meaning: 'Ответ на каждый вопрос подтверждён источником, на который мы можем сослаться.' },
    reviewed: { label: 'Изучено', meaning: 'Мы прочитали открытые сведения. Хотя бы один вопрос пока остаётся без подтверждения.' },
  },
  categories: {
    hair: { label: 'Пересадка волос', lede: 'Хирурги и клиники Стамбула, проверенные по пяти вопросам.' },
    dental: { label: 'Стоматология', lede: 'Стоматологические клиники, проверенные по тем же пяти вопросам.' },
    hotel: { label: 'Отели', lede: 'Отели, которые уже отметил независимый справочник.' },
    restaurant: { label: 'Рестораны', lede: 'Рестораны из независимого гида, с проверкой, едят ли там местные жители.' },
    transfer: { label: 'VIP-трансферы', lede: 'Трансферные компании, проверенные на наличие разрешений и фиксированной письменной цены.' },
  },
  profiles: 'Профили написаны на английском языке.',
  leftOut: { title: 'Кого мы не включили', text: 'Мы не называем места, которые не включили. Причину и число мы публикуем на английской странице.' },
  cta: { title: ['Хотите, чтобы мы', 'проверили место для вас?'], text: 'Напишите, какую клинику, отель или компанию вы рассматриваете и что хотите узнать.', href: '/ru#contact', action: 'Отправить запрос' },
  byline: 'Материал подготовлен редакцией ITO. ITO не получает оплаты ни от одного места на этой странице.',
};
