import ServicesView from '@/app/(en)/components/page/ServicesView';

export default function ServicesPage() {
  return <ServicesView locale="ru" copy={{
    eyebrow: 'Чем мы занимаемся',
    title: <>Наши <em>услуги.</em></>,
    lede: 'Индивидуальное планирование частных поездок и практические материалы для подготовки к визиту в Турцию.',
    heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Лодки в гавани старого города Калеичи в Анталье', caption: 'Гавань Калеичи, Анталья' },
    services: [
      {
        title: 'Планирование частных поездок',
        text: 'Мы планируем частные маршруты с учётом ваших интересов и дат. Объём помощи с размещением, гидами или трансфером и фиксированную плату за выбранный уровень обслуживания согласуем письменно до начала работы.',
        photo: { src: '/images/dest/kas.jpg', alt: 'Лодки в бухте у города Каш на Ликийском побережье', caption: 'Каш, Ликийское побережье' },
        href: '/ru#tourism',
        action: 'О планировании частной поездки',
        linksLabel: 'Статьи по теме (на английском)',
        links: [
          { label: 'Маршрут на семь дней', href: '/blog/7-day-turkey-itinerary', hrefLang: 'en' },
          { label: 'Каппадокия и шары', href: '/blog/cappadocia-hot-air-balloon-2026', hrefLang: 'en' },
          { label: 'Турецкая Ривьера', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide', hrefLang: 'en' },
          { label: 'Гид по Стамбулу', href: '/blog/best-things-to-do-istanbul-first-time', hrefLang: 'en' },
          { label: 'Виза и въезд', href: '/blog/turkey-visa-requirements-2026', hrefLang: 'en' },
        ],
      },
      {
        title: 'Материалы о поездках на лечение',
        text: 'Общая информация о подготовке к поездке на лечение. Узнайте, какие сведения о клинике можно проверить и какие вопросы заранее обсудить с лечащим специалистом.',
        photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Пустой процедурный кабинет с бело-синей кушеткой', caption: 'Иллюстрация: процедурный кабинет' },
        href: '/services/medical-tourism',
        hrefLang: 'en',
        action: 'Читать материалы (на английском)',
        linksLabel: 'Статьи по теме',
        links: [{ label: 'Все статьи по теме (на английском)', href: '/blog?topic=health', hrefLang: 'en' }],
      },
    ],
    cta: {
      title: <>Расскажите <em>о вашей поездке.</em></>,
      text: 'Расскажите о частной поездке и о том, какая помощь с планированием вам нужна.',
      href: '/ru#contact',
      action: 'Запросить консультацию',
    },
  }} />;
}
