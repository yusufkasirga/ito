import Link from 'next/link';
import AboutView from '@/app/(en)/components/page/AboutView';
import { pageStyles as s } from '@/app/(en)/components/page/PageShell';

export default function AboutPage() {
  return <AboutView locale="en" copy={{
    eyebrow: 'About ITO',
    title: <>Private trip planning, <em>from Istanbul.</em></>,
    lede: 'Itinerary of Türkiye is an Istanbul-based team. We plan private trips around your dates, interests and pace, and publish practical guides for visitors.',
    heroPhoto: { src: '/images/home/galata-tower.jpg', alt: 'Galata Tower above the surrounding Istanbul rooftops', caption: 'Galata, Istanbul' },
    paragraphs: [
      'Explore Türkiye with practical guides or ask us to help shape a private itinerary around your dates, interests and needs.',
      'Our destination and arrival guides help you compare places, travel options and what to prepare before your visit. Private planning starts with a written scope and a fixed fee for the service level you choose.',
      'For health travel, we publish general information only. Use the guides to find public registers and prepare questions for your own licensed provider.',
    ],
    sidePhoto: { src: '/images/home/uchisar-guide.webp', alt: 'Uçhisar Castle and the surrounding village rooftops in Cappadocia', caption: 'Uçhisar, Cappadocia' },
    offerEyebrow: 'What we offer',
    offerTitle: <>Ways to plan <em>your visit.</em></>,
    offers: [
      { title: 'Private journeys', text: 'A route, places to stay and practical arrangements shaped around you, with the scope and fixed fee agreed in writing.', href: '/services/tourism', action: 'See private journey planning' },
      { title: 'Practical travel guides', text: 'Arrival, transport, costs and destination choices to read at your own pace.', href: '/blog', action: 'Browse the guides' },
      { title: 'Health travel guides', text: 'General information on public registers, written quotes and questions for your provider.', href: '/services/medical-tourism', action: 'Read the health guides' },
      { title: 'Guides in several languages', text: 'The English collection is the largest. Selected guides are translated into German, Russian, Spanish, Korean and Chinese.', href: '/blog', action: 'Find guides in your language' },
    ],
    company: {
      eyebrow: 'Company',
      title: 'Who runs Itinerary of Türkiye',
      paragraphs: [
        <>Itinerary of Türkiye is based in Istanbul and provides independent private trip planning. You can find our contact details and published company information in the <Link className={s.inline} href="/legal-notice">legal notice</Link>.</>,
        <>Clients pay for the private travel planning they commission. We describe the approach in <Link className={s.inline} href="/standard">The ITO Standard</Link>.</>,
      ],
    },
    cta: {
      title: <>Tell us about <em>your trip.</em></>,
      text: 'Share the dates, interests and practical priorities for your private trip. We will discuss the part you would like help planning.',
      href: '/contact',
      action: 'Discuss a private trip',
    },
  }} />;
}
