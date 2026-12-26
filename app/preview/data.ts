// Preview data for the proposed "The ITO List" site structure.
// Every venue below is a placeholder. Real clinics, hotels and restaurants
// replace these once the research is done and each score has a source.

export type CategoryId = 'clinics' | 'hotels' | 'restaurants' | 'transfers';
export type Mark = 'Selected' | 'Distinguished';

export type Criterion = { id: string; label: string; question: string; evidence: string };

export type Entry = {
  id: string;
  category: CategoryId;
  name: string;
  kind: string;
  city: string;
  district: string;
  mark: Mark;
  priceBand: string;
  image: string;
  summary: string;
  /** 1 to 5 for each criterion of the entry's category, in criterion order. */
  scores: number[];
  notes: string[];
  openQuestion: string;
};

export const categories: { id: CategoryId; label: string; singular: string; lede: string }[] = [
  { id: 'clinics', label: 'Clinics', singular: 'clinic', lede: 'Hair, dental and aesthetic clinics that pass the same six checks.' },
  { id: 'hotels', label: 'Hotels', singular: 'hotel', lede: 'Places to stay that work for a holiday, a recovery, or both.' },
  { id: 'restaurants', label: 'Restaurants', singular: 'restaurant', lede: 'Tables that Istanbul residents book for themselves.' },
  { id: 'transfers', label: 'VIP transfers', singular: 'transfer company', lede: 'Licensed drivers who are there when the flight lands.' },
];

export const criteria: Record<CategoryId, Criterion[]> = {
  clinics: [
    { id: 'licence', label: 'Licence and authorisation', question: 'Is the facility licensed, and authorised to treat international patients?', evidence: 'Ministry of Health facility record and health tourism authorisation number.' },
    { id: 'doctor', label: 'Who performs the procedure', question: 'Does a named, registered doctor do the critical steps?', evidence: 'Doctor registration, written confirmation of roles on the day.' },
    { id: 'quote', label: 'Written, itemised quote', question: 'Is the price itemised, with what is and is not included?', evidence: 'A quote requested as an ordinary patient.' },
    { id: 'aftercare', label: 'Aftercare and follow-up', question: 'Is there a follow-up plan after you fly home, and a remedy if something goes wrong?', evidence: 'Written aftercare protocol and revision policy.' },
    { id: 'reviews', label: 'Independent patient reports', question: 'What do patients say months later, on platforms the clinic does not control?', evidence: 'Dated, linked reviews, including long-term follow-ups and complaints.' },
    { id: 'coordination', label: 'Language and coordination', question: 'Can you reach a medically informed person in your language?', evidence: 'Response test before booking and during recovery.' },
  ],
  hotels: [
    { id: 'location', label: 'Location for your purpose', question: 'How long is the journey to the clinic or the sights you came for?', evidence: 'Measured transfer times at ordinary traffic hours.' },
    { id: 'rooms', label: 'Rooms and quiet', question: 'Are rooms the size, condition and noise level the photos suggest?', evidence: 'Recent guest photos and repeated guest comments.' },
    { id: 'service', label: 'Service', question: 'Do staff solve problems, including late arrivals and special diets?', evidence: 'Guest reports across at least two booking platforms.' },
    { id: 'recovery', label: 'Recovery friendliness', question: 'Lift access, room service, soft-food options, a pharmacy nearby?', evidence: 'Hotel confirmation in writing and guest reports from patients.' },
    { id: 'guests', label: 'Independent guest ratings', question: 'Is the rating consistent across platforms and over the last 12 months?', evidence: 'Linked scores with the date they were read.' },
    { id: 'value', label: 'Value at its price', question: 'Does it deliver what hotels at the same nightly rate deliver?', evidence: 'Comparison with three alternatives in the same area.' },
  ],
  restaurants: [
    { id: 'locals', label: 'Approved by locals', question: 'Do residents eat here, and do Turkish-language reviews agree with visitor reviews?', evidence: 'Share and tone of Turkish-language reviews, local food writers.' },
    { id: 'food', label: 'Food', question: 'Is the cooking the reason people return?', evidence: 'Repeated dish-level comments, guide listings where they exist.' },
    { id: 'consistency', label: 'Consistency', question: 'Has it held its standard for years, on busy nights too?', evidence: 'Years open and review trend over time.' },
    { id: 'welcome', label: 'Welcome for visitors', question: 'Can a visitor book, read the menu and be treated like a regular?', evidence: 'Booking test and visitor reports about service.' },
    { id: 'diet', label: 'Dietary clarity', question: 'Are halal, vegetarian and allergy questions answered clearly?', evidence: 'Written answer from the restaurant.' },
    { id: 'value', label: 'Value at its price', question: 'Is the bill what the menu led you to expect?', evidence: 'Menu prices and complaints about surprises on the bill.' },
  ],
  transfers: [
    { id: 'licence', label: 'Licensed vehicles and drivers', question: 'Does the company hold the permits required to carry passengers commercially?', evidence: 'Company and vehicle permit records.' },
    { id: 'price', label: 'Fixed written price', question: 'Is the fare confirmed in writing, with waiting time and tolls included?', evidence: 'A booking made as an ordinary customer.' },
    { id: 'punctual', label: 'Punctuality', question: 'Do drivers arrive on time, including for night flights?', evidence: 'Dated customer reports and our own test bookings.' },
    { id: 'vehicle', label: 'Vehicle condition', question: 'Is the car the class that was booked, clean and recent?', evidence: 'Customer photos and test bookings.' },
    { id: 'language', label: 'Communication', question: 'Can you reach the driver or dispatcher in your language?', evidence: 'Response test on the day of travel.' },
    { id: 'delay', label: 'Delays and changes', question: 'Is the flight tracked, and what happens if it is late or cancelled?', evidence: 'Written terms.' },
  ],
};

export const sources: Record<CategoryId, string[]> = {
  clinics: ['Trustpilot', 'Google', 'Patient forums'],
  hotels: ['Booking.com', 'Google', 'Tripadvisor'],
  restaurants: ['Google', 'Tripadvisor', 'Local food writers'],
  transfers: ['Google', 'Trustpilot'],
};

const sample = (entry: Entry) => entry;

export const entries: Entry[] = [
  sample({
    id: 'clinic-a', category: 'clinics', name: 'Sample Clinic A', kind: 'Hair transplant', city: 'Istanbul', district: 'Şişli',
    mark: 'Distinguished', priceBand: '$4,500 to $7,000', image: '/images/home/hair-restoration.jpg',
    summary: 'Doctor-led, one patient a day. Higher price, longest follow-up window.',
    scores: [5, 5, 4, 5, 4, 4],
    notes: ['Licence and authorisation numbers shown on request.', 'The named doctor opens channels and draws the hairline.', 'Quote lists grafts, technique, medication and hotel.', '12-month photo follow-up, written revision policy.', 'Long-term reports on two platforms, one unresolved complaint.', 'English and German coordinator, slower at weekends.'],
    openQuestion: 'Revision policy does not state who pays for travel.',
  }),
  sample({
    id: 'clinic-b', category: 'clinics', name: 'Sample Clinic B', kind: 'Hair transplant', city: 'Istanbul', district: 'Ataşehir',
    mark: 'Selected', priceBand: '$3,000 to $4,500', image: '/images/home/aesthetic-clinic.jpg',
    summary: 'Hospital setting, several patients a day, strong coordination.',
    scores: [5, 3, 5, 4, 4, 5],
    notes: ['Operates inside a licensed private hospital.', 'Doctor plans and supervises; technicians place grafts.', 'Fully itemised, valid for 60 days.', '6-month follow-up by video.', 'Many recent reports, fewer beyond the first year.', 'Replies within two hours in five languages.'],
    openQuestion: 'Ask in writing which steps the doctor performs for your case.',
  }),
  sample({
    id: 'clinic-c', category: 'clinics', name: 'Sample Clinic C', kind: 'Dental', city: 'Istanbul', district: 'Nişantaşı',
    mark: 'Distinguished', priceBand: '$3,500 to $9,000', image: '/images/home/dental-veneers.jpg',
    summary: 'In-house laboratory, implant brands named in the quote.',
    scores: [5, 5, 5, 4, 5, 4],
    notes: ['Licensed oral and dental health polyclinic.', 'Specialist named for each stage of treatment.', 'Tooth-by-tooth quote with implant brand and warranty.', 'Written warranty, partner dentists abroad not confirmed.', 'Consistent reports over three years, photos included.', 'English and Arabic, treatment plan sent before travel.'],
    openQuestion: 'Warranty requires check-ups in Istanbul; ask about exceptions.',
  }),
  sample({
    id: 'clinic-d', category: 'clinics', name: 'Sample Clinic D', kind: 'Aesthetic surgery', city: 'Istanbul', district: 'Beşiktaş',
    mark: 'Selected', priceBand: '$5,000 to $8,500', image: '/images/home/aesthetic-clinic.jpg',
    summary: 'Surgeon operates in a JCI-accredited hospital, two nights of inpatient care.',
    scores: [5, 5, 3, 4, 3, 4],
    notes: ['Surgery in an accredited hospital, not an office theatre.', 'Board-registered surgeon, anaesthetist named.', 'Package price, items listed only on request.', 'Check-up on day 7, video follow-up to month 6.', 'Fewer independent reports than peers.', 'Dedicated coordinator during the stay.'],
    openQuestion: 'Ask for the itemised version of the package before paying a deposit.',
  }),
  sample({
    id: 'hotel-a', category: 'hotels', name: 'Sample Hotel A', kind: 'Bosphorus palace hotel', city: 'Istanbul', district: 'Beşiktaş',
    mark: 'Distinguished', priceBand: 'from $650 a night', image: '/images/istanbul/ortakoy-mosque.jpg',
    summary: 'The view and the service people fly for. Not the closest to most clinics.',
    scores: [3, 5, 5, 4, 5, 4],
    notes: ['25 to 45 minutes to Şişli clinics by car.', 'Large, quiet rooms on the water side.', 'Problems solved the same day in guest reports.', 'Room service around the clock, soft diets arranged.', 'Stable across three platforms.', 'Expensive, and guests say it delivers.'],
    openQuestion: 'Garden-side rooms get weekend event noise.',
  }),
  sample({
    id: 'hotel-b', category: 'hotels', name: 'Sample Hotel B', kind: 'City hotel', city: 'Istanbul', district: 'Nişantaşı',
    mark: 'Selected', priceBand: 'from $280 a night', image: '/images/istanbul/golden-horn-rooftops.jpg',
    summary: 'Walking distance to clinics and restaurants. Rooms are smaller.',
    scores: [5, 4, 4, 5, 4, 5],
    notes: ['5 to 15 minutes to most Şişli and Nişantaşı clinics.', 'Compact rooms, good soundproofing.', 'Front desk praised, breakfast is average.', 'Pharmacy next door, lift to every floor.', 'Slight dip in ratings last summer.', 'Strong for the area.'],
    openQuestion: 'Ask for a courtyard room if you sleep lightly.',
  }),
  sample({
    id: 'hotel-c', category: 'hotels', name: 'Sample Hotel C', kind: 'Boutique hotel', city: 'Istanbul', district: 'Karaköy',
    mark: 'Selected', priceBand: 'from $340 a night', image: '/images/istanbul/bosphorus-ferry.jpg',
    summary: 'For a holiday first. Ferries, galleries and the old city are minutes away.',
    scores: [5, 4, 5, 2, 5, 4],
    notes: ['Tram and ferry within a five-minute walk.', 'Characterful rooms, some street noise.', 'Staff book restaurants and boats well.', 'Steps at the entrance, no room service after 23:00.', 'Among the best rated in the district.', 'Fair for the location.'],
    openQuestion: 'Not suited to the first days after surgery.',
  }),
  sample({
    id: 'restaurant-a', category: 'restaurants', name: 'Sample Restaurant A', kind: 'Meyhane', city: 'Istanbul', district: 'Beyoğlu',
    mark: 'Distinguished', priceBand: '$45 to $70 a person', image: '/images/home/turkish-breakfast.jpg',
    summary: 'Forty years of the same meze counter. Book a week ahead.',
    scores: [5, 5, 5, 4, 3, 4],
    notes: ['Most reviews are in Turkish and match visitor reviews.', 'Meze and fish named again and again.', 'Same family, same standard for decades.', 'English menu, staff guide first-timers.', 'Alcohol served, halal status not stated.', 'Bill matches the menu.'],
    openQuestion: 'Ask about halal sourcing before you book.',
  }),
  sample({
    id: 'restaurant-b', category: 'restaurants', name: 'Sample Restaurant B', kind: 'Lokanta', city: 'Istanbul', district: 'Kadıköy',
    mark: 'Selected', priceBand: '$15 to $25 a person', image: '/images/istanbul/moda-pier.jpg',
    summary: 'Regional home cooking that office workers queue for at lunch.',
    scores: [5, 5, 4, 3, 5, 5],
    notes: ['A lunchtime regular for residents.', 'Daily dishes from Anatolian regions.', 'Evenings are less consistent than lunch.', 'No bookings, point-and-choose counter.', 'No alcohol, vegetarian dishes labelled.', 'Among the best value on the Asian side.'],
    openQuestion: 'Arrive before 12:30 or after 14:00.',
  }),
  sample({
    id: 'restaurant-c', category: 'restaurants', name: 'Sample Restaurant C', kind: 'Modern Turkish', city: 'Istanbul', district: 'Beşiktaş',
    mark: 'Selected', priceBand: '$110 to $160 a person', image: '/images/istanbul/maidens-tower.jpg',
    summary: 'Tasting menu with a Bosphorus view, listed in international guides.',
    scores: [3, 5, 4, 5, 4, 3],
    notes: ['Mostly visitors and special occasions.', 'Technique and produce praised.', 'Menu changes each season.', 'Online booking, full English service.', 'Vegetarian menu with notice.', 'Wine pairing raises the bill sharply.'],
    openQuestion: 'Service charge is not shown on the online menu.',
  }),
  sample({
    id: 'transfer-a', category: 'transfers', name: 'Sample Transfer A', kind: 'Private chauffeur service', city: 'Istanbul', district: 'Both airports',
    mark: 'Distinguished', priceBand: '$90 to $160 a transfer', image: '/images/istanbul/bosphorus-ferry.jpg',
    summary: 'Recent Mercedes vans, drivers who wait inside the terminal.',
    scores: [5, 5, 5, 5, 4, 5],
    notes: ['Permits shown on request.', 'Fare confirmed by email, tolls included.', 'On time in every recent report we read.', 'Vehicles under three years old.', 'English-speaking dispatcher, drivers vary.', 'Flights tracked, 90 minutes of free waiting.'],
    openQuestion: 'Child seats must be requested a day ahead.',
  }),
  sample({
    id: 'transfer-b', category: 'transfers', name: 'Sample Transfer B', kind: 'Airport transfer company', city: 'Istanbul', district: 'Istanbul Airport',
    mark: 'Selected', priceBand: '$60 to $95 a transfer', image: '/images/istanbul/ortakoy-mosque.jpg',
    summary: 'Good value for airport runs. Less suited to full-day hire.',
    scores: [5, 4, 4, 4, 3, 4],
    notes: ['Permits shown on request.', 'Fixed fare, night supplement applies.', 'Occasional 10 to 15 minute delays reported.', 'Clean, some older vehicles.', 'Messages answered by translation app.', 'Flights tracked, 60 minutes of free waiting.'],
    openQuestion: 'Confirm the night supplement in writing.',
  }),
];

export const cities = [
  { name: 'Istanbul', href: '/preview/istanbul', image: '/images/dest/istanbul.jpg', line: 'Clinics, palaces on the water and two continents of food.' },
  { name: 'Cappadocia', href: '/destinations/cappadocia', image: '/images/dest/cappadocia.jpg', line: 'Cave suites, valleys and a balloon at dawn.' },
  { name: 'Antalya', href: '/destinations/antalya', image: '/images/dest/antalya.jpg', line: 'Dental care and recovery beside the Mediterranean.' },
  { name: 'Bodrum', href: '/destinations/bodrum', image: '/images/dest/bodrum.jpg', line: 'Summer on the Aegean, by boat and by table.' },
  { name: 'İzmir', href: '/destinations/izmir', image: '/images/dest/izmir.jpg', line: 'Ephesus, the Urla wine route and an easy pace.' },
  { name: 'Kaş', href: '/destinations/kas', image: '/images/dest/kas.jpg', line: 'A small harbour town on the Lycian coast.' },
];

export const tiers = [
  { name: 'Guidance', cabin: 'Like economy: you fly the same route', who: 'You book everything yourself and want an expert check.', includes: ['A one-hour call with an advisor', 'Your plan or quotes reviewed against our criteria', 'A written shortlist from the ITO List'] },
  { name: 'Planned', cabin: 'Like business: the journey is arranged', who: 'You want the whole stay designed and reserved.', includes: ['Everything in Guidance', 'Day-by-day plan with hotels, tables and transfers', 'Your appointment dates fitted into the planr stay', 'Changes handled before you travel'], featured: true },
  { name: 'Private', cabin: 'Like first: someone is with you', who: 'You want a person in Istanbul on your side throughout.', includes: ['Everything in Planned', 'A named advisor reachable during the stay', 'Airport welcome and private driver', 'Interpreter at clinic visits', 'Follow-up after you are home'] },
];

export const reports = [
  { stage: '8 months after', topic: 'Hair transplant', text: 'A patient describes density at eight months and says the clinic answered photo check-ins within a day.', source: 'Sample source · independent review platform' },
  { stage: 'Second visit', topic: 'Dental implants', text: 'A patient explains why the second visit took two days longer than quoted and how the clinic handled the hotel cost.', source: 'Sample source · patient forum' },
  { stage: 'After the stay', topic: 'Hotel', text: 'A guest recovering from surgery reports that the kitchen prepared soft meals without being asked twice.', source: 'Sample source · booking platform' },
];
