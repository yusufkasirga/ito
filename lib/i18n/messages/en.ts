// English text of the shared parts of the site: menu, enquiry form, enquiry block.
// Shape and field notes: lib/i18n/messages/types.ts

import { QUESTION_LIMIT } from '@/lib/lead-form.mjs';
import type { EnquiryMessages, HeaderMessages } from './types';

export const header: HeaderMessages = {
  contact: 'Plan your visit', language: 'Language', navigation: 'Main navigation', open: 'Open menu', close: 'Close menu', menu: 'Explore ITO', search: 'Search guides', guideTopics: 'Blog and guide topics', help: 'Urgent help',
  cardText: 'Tell us your dates and what you have in mind. A person replies within one working day.',
  points: ['Paid only by the traveller', 'A person reads every enquiry'],
  groups: [
    {
      id: 'first', label: 'First visit', href: '/#first-visit',
      description: 'Start with the decisions that make your arrival and first few days easier.',
      overview: 'Start here',
      links: [
        { label: 'Visa & entry', description: 'Find the checks to make for your passport.', href: '/blog/turkey-visa-requirements-2026' },
        { label: 'Airport to your hotel', description: 'Compare Istanbul airport transfers.', href: '/blog/istanbul-airport-transfer' },
        { label: 'Trip costs', description: 'See an example travel budget.', href: '/blog/turkey-trip-cost-2026' },
        { label: 'SIM & mobile data', description: 'Get connected when you arrive.', href: '/blog/turkiye-mobile-data-sim-esim-visitors' },
      ],
      feature: { label: 'Your first days in Istanbul', description: 'See routes for three, five or seven days.', href: '/blog/istanbul-itinerary-3-5-7-days', image: '/images/dest/istanbul.jpg' },
    },
    {
      id: 'private', label: 'Private journeys', href: '/services/tourism',
      description: 'Shape a route around your interests, your dates and the pace you enjoy.',
      overview: 'Explore private planning',
      links: [
        { label: 'Service fee & scope', description: 'See how ITO charges for planning.', href: '/how-we-work' },
        { label: 'Where to stay', description: 'Compare the main bases in Cappadocia.', href: '/blog/cappadocia-where-to-stay-base-town' },
        { label: 'When to visit', description: 'Find a season that fits your trip.', href: '/blog?topic=seasons' },
        { label: 'Food & experiences', description: 'Explore the things you could plan around.', href: '/blog?topic=experiences' },
      ],
      feature: { label: 'See a sample itinerary brief', description: 'Get a feel for what you receive.', href: '/services/tourism#example-plan', image: '/images/dest/kas.jpg' },
    },
    {
      id: 'health', label: 'Health tourism', href: '/services/medical-tourism',
      description: 'Use independent guides to prepare questions, find official registers and read a quote.',
      overview: 'Browse health tourism guides',
      links: [
        { label: 'The ITO List', description: 'Clinics, hotels and restaurants we have checked.', href: '/the-ito-list' },
        { label: 'Check a clinic', description: 'Know which provider details to verify.', href: '/blog/verify-clinic-in-turkey' },
        { label: 'Read a written quote', description: 'Review the costs and what they include.', href: '/services/reading-medical-quote-turkey' },
        { label: 'Plan for follow-up at home', description: 'Know what to discuss before you travel.', href: '/blog/medical-aftercare-abroad-turkey' },
        { label: 'Patient rights & privacy', description: 'Find guides on rights and records.', href: '/blog?topic=health&focus=rights' },
      ],
      feature: { label: 'Prepare for a health journey', description: 'Use the pre-travel planning checklist.', href: '/blog/medical-travel-turkey-planning-checklist', image: '/images/home/galata-tower.jpg' },
    },
    {
      id: 'destinations', label: 'Destinations', href: '/all-turkiye-destinations',
      description: 'Find the right base for the pace, places and experiences you have in mind.',
      overview: 'Explore all destinations',
      links: [
        { label: 'Istanbul', href: '/destinations/istanbul' },
        { label: 'Cappadocia', href: '/destinations/cappadocia' },
        { label: 'Antalya', href: '/destinations/antalya' },
        { label: 'Bodrum', href: '/destinations/bodrum' },
        { label: 'Ephesus', href: '/destinations/ephesus' },
      ],
      feature: { label: 'Compare destinations', description: 'Weigh two places side by side.', href: '/destinations/compare', image: '/images/dest/cappadocia.jpg' },
    },
    {
      id: 'guides', label: 'Blog & guides', href: '/blog',
      description: 'Find a practical answer or browse the complete collection by topic.',
      overview: 'Browse all articles',
      links: [
        { label: 'Search guides', href: '/blog#guide-search' },
        { label: 'Health tourism guides', href: '/blog?topic=health' },
        { label: 'Destinations & itineraries', href: '/blog?topic=destinations' },
        { label: 'Stays & experiences', href: '/blog?topic=experiences' },
        { label: 'Before you travel', href: '/blog?topic=planning' },
        { label: 'Seasons & events', href: '/blog?topic=seasons' },
        { label: 'Business & living', href: '/blog?topic=business' },
        { label: 'Reference library', href: '/blog?collection=references' },
      ],
      feature: { label: 'Accessible travel in Türkiye', description: 'Plan around mobility and access needs.', href: '/blog/accessible-travel-turkey', image: '/images/hero-tram-1000x1250.jpg' },
    },
    {
      id: 'about', label: 'About ITO', href: '/about',
      description: 'See how we plan private trips and publish our guides.',
      overview: 'Meet ITO',
      links: [
        { label: 'Provider review criteria', href: '/standard' },
        { label: 'Editorial policy', href: '/editorial-policy' },
        { label: 'Company details', href: '/legal-notice' },
        { label: 'Contact ITO', href: '/contact' },
      ],
      feature: { label: 'How the service fee works', description: 'See what you pay ITO for and which costs go to providers.', href: '/how-we-work' },
    },
  ],
};

export const leadForm = {
  titles: ['What brings you to Türkiye?', 'What are you planning?', 'How can we reach you?'],
  interest: 'Area of interest', interestPlaceholder: 'Select your interest',
  interests: ['Private trip planning', 'General question'],
  unavailable: 'Online enquiries are unavailable for this service.',
  timeline: 'When would you like to travel?', timelinePlaceholder: 'Select an approximate timeframe',
  timelines: ['Within 2 weeks', 'In 2–4 weeks', 'In 1–2 months', 'In 2–3 months', 'In 3–6 months', 'More than 6 months from now', 'Still deciding'],
  optional: 'Optional',
  tripLabels: { groupSize: 'Number of travellers', destination: 'Places you are considering', support: 'What you need help with' },
  destinations: ['Istanbul', 'Cappadocia', 'Aegean Coast', 'Mediterranean Coast', 'Several regions', 'Another region', 'Still deciding'],
  support: ['Itinerary', 'Stay options', 'Transport options', 'Planning the whole trip'],
  styles: ['Culture & city life', 'Food & local experiences', 'Coast & slower journeys', 'Family travel'],
  stylesLabel: 'What would you like to explore?',
  tripNote: 'What matters most to you on this trip?',
  samples: {
    'istanbul-3-days': 'Starting from the three-day Istanbul itinerary',
    'istanbul-food-days': 'Food-focused days in Istanbul',
    'kas-3-days': 'Three slower days in Kaş',
    'turkiye-5-days': 'Five days in Istanbul and Cappadocia',
    'istanbul-car-free-family': 'Car-free Istanbul with kids',
  },
  removeSample: 'Remove sample',
  questionTitle: 'What would you like to ask?',
  question: 'Your question',
  questionHelp: `Use up to ${QUESTION_LIMIT} characters. Leave out health information, ID numbers and payment details.`,
  name: 'Your name', namePlaceholder: 'Full name', country: 'Country', countryPlaceholder: 'UK, UAE, Germany…',
  contact: 'Preferred contact', contactPlaceholder: 'Select method',
  contacts: ['Email', 'WhatsApp', 'Phone call', 'Video meeting'],
  email: 'Email', phone: 'Phone number', phoneHelp: 'Include your country code, for example +44 7700 900123.',
  back: 'Back', next: 'Continue →', send: 'Submit request', sending: 'Sending…', retry: 'Try again',
  errors: { select: 'Please select an option.', required: 'This field is required.', email: 'Enter a valid email address.', phone: 'Enter a valid phone number with + and your country code.', question: 'Use a short message in plain text.' },
  failure: 'We could not confirm receipt. Your details are still in this form. You can try again or contact ITO directly.',
  successTitle: 'Thank you. Your enquiry was recorded.',
  successTrip: 'The ITO team will review your enquiry and discuss your route and planning needs with you.',
  successQuestion: 'The ITO team will review your question.',
  successChannels: ['We will reply by email.', 'We will message you on WhatsApp.', 'We will call the number you provided.', 'We will email you to arrange a video call.'],
  whatsapp: 'Message us on WhatsApp', directEmail: 'Email ITO',
  safety: 'Please leave medical reports, photos, ID documents and payment details out of your first message.',
  privacy: 'We use these details to respond to your enquiry.', privacyLink: 'Privacy policy',
  step: 'Step {step} of {total}',
  privacyHref: '/privacy',
};

export const enquiry: EnquiryMessages = {
  eyebrow: 'Ask ITO',
  title: 'Have a question about your trip?',
  lede: 'Leave your details and a member of the ITO team will reply personally. There is no obligation and no automated sales call.',
  points: ['A real person reads every enquiry', 'Reply by email, WhatsApp, phone or video call', 'Independent planning, paid by you, not by providers'],
  trip: 'Private trip planning', other: 'General question',
};
