import Link from 'next/link';
import AboutView from '@/app/(en)/components/page/AboutView';
import { pageStyles as s } from '@/app/(en)/components/page/PageShell';

export default function AboutPage() {
  return <AboutView locale="de" copy={{
    eyebrow: 'Über ITO',
    title: <>Private Reiseplanung, <em>aus Istanbul.</em></>,
    lede: 'Itinerary of Türkiye veröffentlicht Reiseratgeber und bietet individuelle Planung für private Reisen an.',
    heroPhoto: { src: '/images/home/galata-tower.jpg', alt: 'Der Galataturm über den Dächern von Istanbul', caption: 'Galata, Istanbul' },
    paragraphs: [
      'Für die private Reise besprechen wir Ihre Interessen und Reisezeit. Der Leistungsumfang und das feste Honorar für die gewählte Leistungsstufe werden vorab schriftlich vereinbart.',
      'Unsere Ratgeber zu Reisezielen, Anreise und Unterkünften helfen Ihnen, den Besuch selbst vorzubereiten.',
      <>Die <Link className={s.inline} href="/services/medical-tourism" hrefLang="en">Ratgeber zu Gesundheitsreisen (auf Englisch)</Link> enthalten allgemeine Informationen. Ihre Behandlung besprechen Sie mit medizinischen Fachkräften.</>,
    ],
    sidePhoto: { src: '/images/home/uchisar-guide.webp', alt: 'Die Burg von Uçhisar über den Dächern des Dorfes in Kappadokien', caption: 'Uçhisar, Kappadokien' },
    offerEyebrow: 'Was wir bieten',
    offerTitle: <>Private Reiseplanung <em>und Ratgeber.</em></>,
    offers: [
      { title: 'Private Reisen', text: 'Route, Unterkünfte und praktische Organisation nach Ihren Interessen. Umfang und festes Honorar vereinbaren wir schriftlich.', href: '/de/services', action: 'Leistungen ansehen' },
      { title: 'Reiseorganisation', text: 'Informationen zu Anreise, Verkehr und Unterkünften.', href: '/de/blog', action: 'Ratgeber lesen' },
      { title: 'Gesundheitsreisen', text: 'Allgemeine Informationen zur Vorbereitung, zu schriftlichen Angeboten und zu Fragen für das Behandlungsteam.', href: '/services/medical-tourism', hrefLang: 'en', action: 'Zu den Ratgebern (Englisch)' },
      { title: 'Deutschsprachige Ratgeber', text: 'Artikel zu Reisezielen und zur Reisevorbereitung.', href: '/de/blog', action: 'Alle Artikel' },
    ],
    cta: {
      title: <>Erzählen Sie uns <em>von Ihrer Reise.</em></>,
      text: 'Schildern Sie uns Ihre private Reise und die Planungshilfe, die Sie suchen.',
      href: '/de#contact',
      action: 'Beratung anfragen',
    },
  }} />;
}
