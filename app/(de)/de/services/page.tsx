import ServicesView from '@/app/(en)/components/page/ServicesView';

export default function ServicesPage() {
  return <ServicesView locale="de" copy={{
    eyebrow: 'Was wir tun',
    title: <>Unsere <em>Leistungen.</em></>,
    lede: 'Individuelle Planung für private Reisen und praktische Ratgeber zur Vorbereitung Ihres Türkei-Besuchs.',
    heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Boote im Hafen der Altstadt Kaleiçi in Antalya', caption: 'Hafen von Kaleiçi, Antalya' },
    services: [
      {
        title: 'Private Reiseplanung',
        text: 'Wir planen private Routen nach Ihren Interessen und Reisedaten. Den Umfang der Unterstützung, etwa bei Unterkunft, Guides oder Transfer, und das feste Honorar für die gewählte Leistungsstufe vereinbaren wir vorab schriftlich.',
        photo: { src: '/images/dest/kas.jpg', alt: 'Boote in der Bucht von Kaş an der lykischen Küste', caption: 'Kaş, lykische Küste' },
        href: '/de#tourism',
        action: 'Private Reiseplanung ansehen',
        linksLabel: 'Passende Reiseratgeber',
        links: [
          { label: 'Route für sieben Tage', href: '/de/blog/7-day-turkey-itinerary-istanbul-cappadocia' },
          { label: 'Kappadokien & Ballons', href: '/de/blog/cappadocia-hot-air-balloon-guide' },
          { label: 'Türkische Riviera', href: '/de/blog/turkish-riviera-antalya-bodrum-fethiye-guide' },
          { label: 'Istanbul-Guide', href: '/de/blog/best-things-to-do-istanbul-first-time' },
          { label: 'Visum & Einreise', href: '/de/blog/turkey-visa-travel-requirements-2026' },
        ],
      },
      {
        title: 'Ratgeber zu Gesundheitsreisen',
        text: 'Allgemeine Informationen zur Planung einer Gesundheitsreise. Erfahren Sie, welche Angaben Sie bei einer Klinik prüfen und welche Fragen Sie vorab mit Ihrem Behandlungsteam klären können.',
        photo: { src: '/images/home/aesthetic-clinic.jpg', alt: 'Ein leerer Behandlungsraum mit weiß-blauer Liege', caption: 'Symbolbild eines Behandlungsraums' },
        href: '/services/medical-tourism',
        hrefLang: 'en',
        action: 'Gesundheitsratgeber lesen (Englisch)',
        linksLabel: 'Passende Artikel',
        links: [{ label: 'Deutschsprachige Artikel', href: '/de/blog?q=Gesundheitsreisen' }],
      },
    ],
    cta: {
      title: <>Erzählen Sie uns <em>von Ihrer Reise.</em></>,
      text: 'Schildern Sie uns Ihre private Reise und die Planungshilfe, die Sie suchen.',
      href: '/de#contact',
      action: 'Beratung anfragen',
    },
  }} />;
}
