import Link from 'next/link';
import AboutView from '@/app/(en)/components/page/AboutView';
import { pageStyles as s } from '@/app/(en)/components/page/PageShell';

export default function AboutPage() {
  return <AboutView locale="ru" copy={{
    eyebrow: 'Об ITO',
    title: <>Частные поездки по Турции. <em>Планируем из Стамбула.</em></>,
    lede: 'Itinerary of Türkiye публикует путеводители и помогает планировать частные поездки.',
    heroPhoto: { src: '/images/home/galata-tower.jpg', alt: 'Галатская башня над крышами Стамбула', caption: 'Галата, Стамбул' },
    paragraphs: [
      'Мы обсуждаем ваши интересы и даты частной поездки. Объём работы и стоимость услуги согласуются письменно до начала работы.',
      'Наши материалы о направлениях, прибытии и размещении помогут подготовиться к поездке самостоятельно.',
      <><Link className={s.inline} href="/services/medical-tourism" hrefLang="en">Материалы о поездках на лечение (на английском)</Link> содержат общую информацию. Вопросы о вашем лечении обсуждайте с медицинским специалистом.</>,
    ],
    sidePhoto: { src: '/images/home/uchisar-guide.webp', alt: 'Крепость Учхисар над крышами деревни в Каппадокии', caption: 'Учхисар, Каппадокия' },
    offerEyebrow: 'Что мы предлагаем',
    offerTitle: <>Частные поездки <em>и путеводители.</em></>,
    offers: [
      { title: 'Частные поездки', text: 'Маршрут, размещение и организация с учётом ваших интересов. Объём и стоимость согласуем письменно.', href: '/ru/services', action: 'Об услугах' },
      { title: 'Подготовка к поездке', text: 'Информация о прибытии, транспорте и размещении.', href: '/ru/blog', action: 'Читать статьи' },
      { title: 'Поездки на лечение', text: 'Справочные материалы о подготовке, письменных предложениях и вопросах для лечащего специалиста.', href: '/services/medical-tourism', hrefLang: 'en', action: 'К материалам (на английском)' },
      { title: 'Путеводители', text: 'Статьи о направлениях и подготовке к поездке.', href: '/ru/blog', action: 'Все статьи' },
    ],
    cta: {
      title: <>Расскажите <em>о вашей поездке.</em></>,
      text: 'Расскажите о частной поездке и о том, какая помощь с планированием вам нужна.',
      href: '/ru#contact',
      action: 'Запросить консультацию',
    },
  }} />;
}
