/** Direct reading paths for the homepage; health links offer information only. */
export const homeTaskGroups = [
  {
    id: 'before-you-go',
    title: 'Before you go',
    links: [
      { label: 'Check customs and packing allowances', href: '/blog/turkiye-customs-allowances-arrival-checklist' },
      { label: 'Plan cards, cash and payments', href: '/blog/currency-money-in-turkey-2026' },
      { label: 'Pack for your route and the weather', href: '/services/packing-list-turkey-2026' },
      { label: 'Read about local customs and etiquette', href: '/blog/turkish-culture-etiquette' },
    ],
  },
  {
    id: 'arrivals-and-transport',
    title: 'Arrivals and transport',
    links: [
      { label: 'Prepare for a late-night arrival', href: '/destinations/late-night-arrival-istanbul' },
      { label: 'Compare Istanbul airports', href: '/blog/istanbul-airport-or-sabiha-gokcen' },
      { label: 'Check what to do when ferries are cancelled', href: '/blog/istanbul-ferry-cancellations-bad-weather' },
      { label: 'Find luggage-storage information', href: '/blog/luggage-storage-istanbul' },
      { label: 'Plan an Istanbul layover', href: '/blog/istanbul-layover-itinerary' },
    ],
  },
  {
    id: 'routes-and-stays',
    title: 'Routes and places to stay',
    links: [
      { label: 'Choose an Istanbul neighbourhood', href: '/blog/where-to-stay-in-istanbul' },
      { label: 'Explore a three-day Cappadocia route', href: '/blog/3-days-in-cappadocia' },
      { label: 'Choose where to stay in Cappadocia', href: '/blog/cappadocia-where-to-stay-base-town' },
      { label: 'Plan a five-day Türkiye trip', href: '/blog/5-day-turkey-itinerary' },
      { label: 'Explore a rail and ferry itinerary', href: '/blog/no-fly-turkey-itinerary' },
    ],
  },
  {
    id: 'family-and-access',
    title: 'Family and access needs',
    links: [
      { label: 'Plan a car-free family trip', href: '/blog/car-free-family-itinerary-turkey' },
      { label: 'Find step-free Istanbul Metro access', href: '/blog/istanbul-metro-step-free-access' },
      { label: 'Plan for accessibility across Türkiye', href: '/blog/accessible-travel-turkey' },
      { label: 'Plan a trip with children', href: '/blog/turkey-family-itinerary' },
      { label: 'Check Istanbul museum accessibility', href: '/blog/istanbul-museum-access-planning-checklist' },
      { label: 'Read about airport wheelchair assistance', href: '/blog/wheelchair-assistance-istanbul-airport' },
      { label: 'Prepare for travel with food allergies', href: '/blog/food-allergy-turkey-guide' },
    ],
  },
  {
    id: 'costs-and-private-planning',
    title: 'Costs and private planning',
    links: [
      { label: 'See the fixed ITO fee for each service level', href: '/how-we-work#service-fee' },
      { label: 'See a sample private planning brief', href: '/services/tourism#example-plan' },
      { label: 'Compare private, group and DIY travel', href: '/blog/private-tour-vs-group-tour-turkey' },
      { label: 'Compare Istanbul Museum Pass with single tickets', href: '/blog/istanbul-museum-pass-or-single-tickets' },
      { label: 'Read the service terms', href: '/terms' },
    ],
  },
  {
    id: 'health-travel-information',
    title: 'Health travel information',
    links: [
      { label: 'Read the health-travel preparation checklist', href: '/blog/medical-travel-turkey-planning-checklist' },
      { label: 'Prepare questions before paying a clinic', href: '/blog/questions-to-ask-clinic-turkey' },
      { label: 'Read about medical travel insurance', href: '/blog/medical-travel-insurance-turkey' },
      { label: 'Understand patient rights and communication', href: '/blog/patient-rights-turkey-foreigners' },
      { label: 'Check how to verify a dental implant brand', href: '/blog/dental-implant-brands-turkey' },
    ],
  },
] as const;
