export type Interest = 'culture' | 'food' | 'coast' | 'shopping' | 'wellness';
export type CityId = 'istanbul' | 'cappadocia' | 'antalya' | 'bodrum' | 'izmir';
export type Purpose = 'holiday' | 'treatment';
export type Pace = 'easy' | 'balanced' | 'full';
export type Treatment = 'hair' | 'dental' | 'aesthetic' | 'checkup';

export type DayIdea = {
  title: string;
  area: string;
  morning: string;
  afternoon: string;
  evening: string;
  why: string;
  tags: Interest[];
  /** 1 is gentle enough for a recovery day, 3 is a long day on foot. */
  effort: 1 | 2 | 3;
  guide?: { label: string; href: string };
};

export type PlanDay = DayIdea & { kind?: 'care' | 'move' };

export const interests: { id: Interest; label: string }[] = [
  { id: 'culture', label: 'History and culture' },
  { id: 'food', label: 'Food' },
  { id: 'coast', label: 'Sea and coast' },
  { id: 'shopping', label: 'Shopping' },
  { id: 'wellness', label: 'Rest and wellness' },
];

export const treatments: { id: Treatment; label: string; minDays: number; guide: { label: string; href: string } }[] = [
  { id: 'hair', label: 'Hair transplant', minDays: 4, guide: { label: 'How many days a hair transplant needs', href: '/blog/how-many-days-istanbul-hair-transplant' } },
  { id: 'dental', label: 'Dental treatment', minDays: 5, guide: { label: 'How many days dental work needs', href: '/blog/how-long-dental-trip-turkey' } },
  { id: 'aesthetic', label: 'Aesthetic surgery', minDays: 8, guide: { label: 'A seven-day rhinoplasty timeline', href: '/blog/rhinoplasty-7-day-timeline-istanbul' } },
  { id: 'checkup', label: 'Health check-up', minDays: 3, guide: { label: 'What an executive check-up includes', href: '/blog/executive-health-checkup-istanbul' } },
];

export const cityPlans: Record<CityId, { name: string; base: string; arrive: string; guide: { label: string; href: string }; days: DayIdea[] }> = {
  istanbul: {
    name: 'Istanbul',
    base: 'Stay in Karaköy or Sultanahmet for a first visit, Nişantaşı if you are here for a clinic.',
    arrive: 'Istanbul Airport (IST) is 45 to 75 minutes from the centre by car.',
    guide: { label: 'Where to stay in Istanbul', href: '/blog/where-to-stay-in-istanbul' },
    days: [
      { title: 'The old city', area: 'Sultanahmet', morning: 'Hagia Sophia at opening time, then the Basilica Cistern.', afternoon: 'Topkapı Palace and its gardens, or the Archaeological Museums if you prefer fewer crowds.', evening: 'Dinner on a terrace facing the Blue Mosque.', why: 'These sights are five minutes apart, so the day is spent inside them and not in traffic.', tags: ['culture'], effort: 3, guide: { label: 'Three days in Istanbul', href: '/blog/3-days-in-istanbul-itinerary' } },
      { title: 'Bosphorus by water', area: 'Karaköy to the upper Bosphorus', morning: 'A slow breakfast, then the ferry or a private boat north along both shores.', afternoon: 'Lunch by the water in Bebek or Arnavutköy and a short walk along the quay.', evening: 'Sunset drinks on a rooftop.', why: 'The water is the easiest way to understand the city, and it is almost all sitting down.', tags: ['coast', 'wellness'], effort: 1, guide: { label: 'Choosing a Bosphorus cruise', href: '/blog/bosphorus-cruise-istanbul' } },
      { title: 'Galata and Beyoğlu', area: 'Galata, Karaköy, Cihangir', morning: 'Galata Tower early, then the lanes down to Karaköy for coffee.', afternoon: 'Istanbul Modern and the Galataport waterfront.', evening: 'A meyhane table with meze and fish.', why: 'Downhill in the morning, flat in the afternoon, and dinner is where you already are.', tags: ['culture', 'food'], effort: 2, guide: { label: 'Galata and Karaköy on foot', href: '/blog/galata-karakoy-istanbul' } },
      { title: 'The Asian side for lunch', area: 'Kadıköy and Moda', morning: 'Ferry to Kadıköy and a walk through the market with tastings.', afternoon: 'A long lokanta lunch, then tea on the Moda seafront.', evening: 'Ferry back at dusk, when the skyline is at its best.', why: 'Residents eat here. The ferry both ways is part of the pleasure.', tags: ['food'], effort: 2, guide: { label: 'Kadıköy market and Moda', href: '/destinations/kadikoy-moda-istanbul' } },
      { title: 'Bazaars and a hamam', area: 'Grand Bazaar to Süleymaniye', morning: 'Grand Bazaar hans with someone who knows the workshops.', afternoon: 'Süleymaniye Mosque and the Spice Bazaar.', evening: 'A historic hamam, then an early night.', why: 'Shopping first while you are fresh, the bath last so you sleep well.', tags: ['shopping', 'wellness', 'culture'], effort: 2, guide: { label: 'Shopping the Grand Bazaar well', href: '/blog/grand-bazaar-istanbul-tips' } },
      { title: 'Balat and the Golden Horn', area: 'Fener and Balat', morning: 'Coloured houses, the Patriarchate and small churches.', afternoon: 'Coffee and antique shops, then a boat down the Golden Horn.', evening: 'Dinner in Karaköy.', why: 'A quieter, more local day after the big monuments.', tags: ['culture'], effort: 2, guide: { label: 'Balat and Fener walking route', href: '/blog/balat-fener-istanbul-guide' } },
      { title: 'Nişantaşı and a garden lunch', area: 'Nişantaşı and Maçka', morning: 'Boutiques and a pâtisserie on Abdi İpekçi.', afternoon: 'A long lunch, then Maçka Park or the hotel spa.', evening: 'A tasting menu, booked ahead.', why: 'Flat, shaded and close to most clinics, which makes it right for a rest day.', tags: ['shopping', 'food', 'wellness'], effort: 1, guide: { label: 'A guide to Nişantaşı', href: '/destinations/nisantasi-istanbul-guide' } },
      { title: 'Princes’ Islands', area: 'Büyükada', morning: 'Fast ferry to Büyükada and an electric buggy around the island.', afternoon: 'Fish lunch by the harbour and a swim in season.', evening: 'Ferry back and a light dinner.', why: 'No cars and sea air. A good last day before a flight.', tags: ['coast', 'wellness'], effort: 2, guide: { label: 'A day on the Princes’ Islands', href: '/blog/princes-islands-istanbul' } },
    ],
  },
  cappadocia: {
    name: 'Cappadocia',
    base: 'Stay in Uçhisar for views and quiet, Göreme to walk everywhere.',
    arrive: 'Fly from Istanbul to Kayseri or Nevşehir in about 80 minutes.',
    guide: { label: 'Where to stay in Cappadocia', href: '/blog/where-to-stay-in-cappadocia' },
    days: [
      { title: 'Balloon morning', area: 'Göreme valleys', morning: 'Hot-air balloon at sunrise, then breakfast back at the cave hotel.', afternoon: 'Rest, then the Göreme Open Air Museum when the groups have left.', evening: 'Dinner in Uçhisar with a view of the valley.', why: 'The balloon goes first so there is a spare morning if wind cancels the flight.', tags: ['culture', 'wellness'], effort: 2, guide: { label: 'Booking a balloon flight', href: '/blog/cappadocia-hot-air-balloon-2026' } },
      { title: 'Valleys on foot', area: 'Rose and Red Valley', morning: 'A guided walk through Rose Valley and its rock churches.', afternoon: 'Lunch in Çavuşin and a slow afternoon by the pool.', evening: 'Sunset from Red Valley.', why: 'Walk in the cool of the morning, watch the colours in the evening.', tags: ['culture', 'coast'], effort: 3, guide: { label: 'The best walks in Cappadocia', href: '/blog/cappadocia-hiking-trails' } },
      { title: 'Underground city and pottery', area: 'Kaymaklı and Avanos', morning: 'Kaymaklı underground city with a guide.', afternoon: 'A pottery workshop in Avanos beside the river.', evening: 'Local wine tasting in Ürgüp.', why: 'A car day that rests your legs after the valleys.', tags: ['culture', 'shopping', 'food'], effort: 2, guide: { label: 'Cappadocia food and wine', href: '/blog/cappadocia-food-and-wine' } },
    ],
  },
  antalya: {
    name: 'Antalya',
    base: 'Stay in Kaleiçi for character, Lara or Belek for a resort.',
    arrive: 'Antalya Airport is 20 to 40 minutes from the city.',
    guide: { label: 'Antalya travel guide', href: '/blog/antalya-travel-guide' },
    days: [
      { title: 'Kaleiçi old town', area: 'Kaleiçi', morning: 'Hadrian’s Gate and the old harbour lanes.', afternoon: 'The Archaeology Museum, then a swim at Konyaaltı.', evening: 'Dinner above the harbour.', why: 'Old town before the heat, museum at midday, sea in the late afternoon.', tags: ['culture', 'coast'], effort: 2, guide: { label: 'Antalya travel guide', href: '/blog/antalya-travel-guide' } },
      { title: 'Ancient cities', area: 'Perge and Aspendos', morning: 'Perge with a guide.', afternoon: 'Lunch by the river and the theatre at Aspendos.', evening: 'A quiet evening at the hotel.', why: 'Both sites share one road, so one driver covers the day.', tags: ['culture'], effort: 3 },
      { title: 'A day by the sea', area: 'Lara or a boat from the harbour', morning: 'A private boat along the cliffs to the lower Düden waterfall.', afternoon: 'Beach club or hotel spa.', evening: 'Seafood dinner.', why: 'A full rest day keeps the rest of the trip enjoyable.', tags: ['coast', 'wellness'], effort: 1, guide: { label: 'Antalya’s waterfalls', href: '/services/antalya-waterfalls-guide' } },
    ],
  },
  bodrum: {
    name: 'Bodrum',
    base: 'Stay in Yalıkavak for the marina, Türkbükü for beach clubs, the town for walking.',
    arrive: 'Bodrum Airport is 35 to 60 minutes from most hotels.',
    guide: { label: 'Bodrum peninsula guide', href: '/blog/bodrum-travel-guide' },
    days: [
      { title: 'Castle and town', area: 'Bodrum town', morning: 'The castle and its underwater archaeology museum.', afternoon: 'Lunch in the market streets and a swim.', evening: 'Dinner on the waterfront.', why: 'The one sightseeing day, done before the heat builds.', tags: ['culture', 'food'], effort: 2, guide: { label: 'Visiting Bodrum Castle', href: '/services/bodrum-castle-museum-tickets' } },
      { title: 'A day on a gulet', area: 'Bodrum bays', morning: 'Board a private gulet and anchor in the first bay.', afternoon: 'Lunch cooked on board, swim, sleep.', evening: 'Back at sunset, dinner in Gümüşlük with your feet near the water.', why: 'The peninsula is best seen from the sea.', tags: ['coast', 'wellness', 'food'], effort: 1 },
      { title: 'Yalıkavak', area: 'Yalıkavak marina', morning: 'A late start and the village market.', afternoon: 'Beach club.', evening: 'Dinner at the marina.', why: 'An unplanned day is what most people remember from Bodrum.', tags: ['shopping', 'coast'], effort: 1 },
    ],
  },
  izmir: {
    name: 'İzmir and Ephesus',
    base: 'Stay in Alsancak for the city, Urla or Alaçatı for vineyards and the coast.',
    arrive: 'İzmir Airport is 25 minutes from the city, an hour from Ephesus.',
    guide: { label: 'İzmir city guide', href: '/blog/izmir-travel-guide' },
    days: [
      { title: 'Ephesus', area: 'Selçuk', morning: 'Ephesus from the upper gate at opening, with the Terrace Houses.', afternoon: 'Lunch in Şirince village among the vineyards.', evening: 'Back to the coast for dinner.', why: 'Walking downhill through the site, early, is the comfortable way to see it.', tags: ['culture'], effort: 3 },
      { title: 'Urla wine route', area: 'Urla', morning: 'Two small wineries with a driver.', afternoon: 'A long lunch at a farm restaurant.', evening: 'The harbour at Urla İskele.', why: 'Tastings need a driver and an unhurried lunch.', tags: ['food', 'wellness'], effort: 1, guide: { label: 'The Urla wine route', href: '/blog/urla-wine-route-izmir' } },
      { title: 'İzmir city', area: 'Kemeraltı and Kordon', morning: 'Kemeraltı bazaar and the old synagogues.', afternoon: 'Coffee on the Kordon and the ferry to Karşıyaka.', evening: 'Meze by the bay.', why: 'A market morning and a waterfront afternoon show both sides of the city.', tags: ['shopping', 'food', 'culture'], effort: 2, guide: { label: 'İzmir city guide', href: '/blog/izmir-travel-guide' } },
    ],
  },
};

const care = (title: string, morning: string, afternoon: string, evening: string, why: string): PlanDay => ({
  kind: 'care', title, area: 'Clinic and hotel', morning, afternoon, evening, why, tags: [], effort: 1,
});

/** Days fixed by the treatment. The clinic's own schedule always replaces these. */
export function careDays(treatment: Treatment): { start: PlanDay[]; end: PlanDay[] } {
  const arrival = care('Arrive and meet the clinic', 'Private transfer from the airport to your hotel.', 'Consultation, tests and a written plan for the days ahead.', 'A light dinner near the hotel and an early night.', 'Meeting the doctor before the procedure day leaves time for questions and a change of mind.');
  const lastCheck = care('Final check and departure', 'Last check at the clinic and written aftercare instructions.', 'Time for a calm lunch and packing.', 'Private transfer to the airport.', 'A check on the last day means you leave with your questions answered and documents in hand.');
  if (treatment === 'hair') return { start: [arrival, care('Procedure day', 'The procedure usually takes most of the day.', 'Lunch is provided at the clinic.', 'Back to the hotel by car. Dinner in your room.', 'Nothing else is planned today.'), care('First wash and rest', 'Short visit to the clinic for the first wash.', 'Rest at the hotel, out of the sun.', 'A quiet dinner nearby.', 'Sun, sweat and crowds are best avoided for the first days.')], end: [lastCheck] };
  if (treatment === 'dental') return { start: [arrival, care('Treatment begins', 'First long appointment: preparation and temporaries.', 'Soft lunch, then rest.', 'An easy dinner, nothing hard or very hot.', 'The laboratory needs the next days to make your final teeth.')], end: [care('Fitting', 'Fitting appointment and adjustments.', 'Free afternoon.', 'A dinner you have been waiting for.', 'A spare day after the fitting allows for a second adjustment.'), lastCheck] };
  if (treatment === 'aesthetic') return { start: [arrival, care('Surgery day', 'Admission to the hospital and surgery.', 'Recovery under nursing care.', 'Overnight in hospital.', 'Your companion can have a guided day in the city.'), care('Hospital, then hotel', 'Morning round with your surgeon.', 'Discharge and transfer to the hotel.', 'Room service and rest.', 'The first night out of hospital is planned as a non-event.'), care('Rest', 'Breakfast in the room.', 'A short walk if your surgeon agrees.', 'A light dinner at the hotel.', 'Swelling peaks around now, so nothing is scheduled.'), care('Rest and a first outing', 'A slow morning.', 'An hour in a shaded café nearby.', 'Dinner at the hotel.', 'One small outing a day is enough this week.')], end: [lastCheck] };
  return { start: [arrival, care('Check-up day', 'Fasting tests, imaging and consultations.', 'Results reviewed with the doctor.', 'A proper dinner at last.', 'Most programmes finish in one long day.')], end: [] };
}

export function buildPlan({ city, second, days, purpose, treatment, pace, picked }: {
  city: CityId; second: CityId | ''; days: number; purpose: Purpose; treatment: Treatment; pace: Pace; picked: Interest[];
}): PlanDay[] {
  const rank = (ideas: DayIdea[], gentle: boolean) => ideas
    .filter((idea) => !gentle || idea.effort <= 2)
    .map((idea, index) => ({ idea, score: idea.tags.filter((tag) => picked.includes(tag)).length * 10 - (gentle ? idea.effort * 4 : 0) - index * 0.1 }))
    .sort((a, b) => b.score - a.score)
    .map(({ idea }) => idea);
  const soften = (idea: DayIdea): PlanDay => pace === 'easy' && idea.effort > 1
    ? { ...idea, afternoon: 'Kept free. Return to the hotel, or carry on if you feel like it.' }
    : idea;
  const open: PlanDay = {
    title: 'An open day', area: 'Your choice', effort: 1, tags: [],
    morning: 'No alarm. Your advisor suggests two or three options the evening before.', afternoon: 'Return to a place you liked, or take a day trip.',
    evening: 'A table booked wherever the day ends.', why: 'Longer trips need days without a plan. They are often the ones people remember.',
  };
  const pad = (plan: PlanDay[], length: number) => [...plan, ...Array.from({ length: Math.max(0, length - plan.length) }, () => open)];

  if (purpose === 'treatment') {
    const fixed = careDays(treatment);
    const free = Math.max(0, days - fixed.start.length - fixed.end.length);
    const gentle = pad(rank(cityPlans[city].days, true).slice(0, free).map(soften), free);
    return [...fixed.start, ...gentle, ...fixed.end];
  }

  const firstCount = second && second !== city && days >= 6 ? Math.ceil(days * 0.6) : days;
  const first = pad(rank(cityPlans[city].days, false).slice(0, firstCount).map(soften), firstCount);
  if (firstCount === days || !second) return first;
  const move: PlanDay = {
    kind: 'move', title: `${cityPlans[city].name} to ${cityPlans[second].name}`, area: 'Travel day', effort: 1, tags: [],
    morning: 'A last unhurried breakfast, then a private transfer to the airport.', afternoon: `${cityPlans[second].arrive} Check in and rest.`,
    evening: 'A first dinner close to the hotel.', why: 'A travel day with nothing else in it keeps the second half of the trip relaxed.',
  };
  const rest = pad(rank(cityPlans[second].days, false).slice(0, days - firstCount - 1).map(soften), days - firstCount - 1);
  return [...first, move, ...rest];
}
