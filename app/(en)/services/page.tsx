import ServicesView from '@/app/(en)/components/page/ServicesView';

export default function ServicesPage() {
  return <ServicesView locale="en" copy={{
    eyebrow: 'What we do',
    title: <>Private planning <em>and guides.</em></>,
    lede: 'Plan a private trip with ITO, or use our travel and health guides to prepare independently.',
    heroPhoto: { src: '/images/dest/antalya.jpg', alt: 'Boats moored in Antalya’s Kaleiçi harbour', caption: 'Kaleiçi harbour, Antalya' },
    services: [
      {
        title: 'Private trip planning',
        text: 'Shape a private itinerary around your dates, interests and pace. We agree what to research or coordinate, the fixed fee for the service level you choose and what each provider is responsible for in writing.',
        photo: { src: '/images/pexels-2325446-1920x1080.jpg', alt: 'Hot-air balloons above the valleys of Cappadocia', caption: 'Cappadocia' },
        href: '/services/tourism',
        action: 'See private trip planning',
        linksLabel: 'Related travel guides',
        links: [
          { label: 'A seven-day route', href: '/blog/7-day-turkey-itinerary' },
          { label: 'Cappadocia balloons', href: '/blog/cappadocia-hot-air-balloon-2026' },
          { label: 'The Turkish Riviera', href: '/blog/turkish-riviera-antalya-bodrum-fethiye-guide' },
          { label: 'Istanbul for a first visit', href: '/blog/best-things-to-do-istanbul-first-time' },
          { label: 'Visa and entry', href: '/blog/turkey-visa-requirements-2026' },
        ],
      },
      {
        title: 'Health travel guides',
        text: 'Read general information on public provider registers, written treatment quotes and follow-up questions. Speak directly to your licensed provider about individual care.',
        photo: { src: '/images/home/galata-tower.jpg', alt: 'Galata Tower above the surrounding Istanbul rooftops', caption: 'Galata, Istanbul' },
        href: '/services/medical-tourism',
        action: 'Read the health travel guides',
        linksLabel: 'Related health travel guides',
        links: [
          { label: 'Provider registers', href: '/blog/verify-clinic-in-turkey' },
          { label: 'Written quotes', href: '/services/reading-medical-quote-turkey' },
          { label: 'Follow-up questions', href: '/blog/medical-aftercare-abroad-turkey' },
          { label: 'Planning checklist', href: '/blog/medical-travel-turkey-planning-checklist' },
        ],
      },
    ],
    cta: {
      title: <>Tell us about <em>your trip.</em></>,
      text: 'Share what you would like help planning for your private trip.',
      href: '/contact',
      action: 'Discuss a private trip',
    },
  }} />;
}
