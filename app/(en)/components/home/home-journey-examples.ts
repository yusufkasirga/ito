import type { TripSample, TripStyle } from '@/lib/lead-form.mjs';

export const ferryPierCredit = {
  name: 'CeeGee',
  source: 'https://commons.wikimedia.org/wiki/File:Kad%C4%B1k%C3%B6yOldFerryPier.jpg',
  license: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

type ExampleDay = { title: string; plan: string };

type JourneyExample = {
  label: string;
  sample: TripSample;
  title: string;
  duration: string;
  audience: string;
  focus: string;
  pace: string;
  brief: string;
  decision: string;
  guide: { href: string; label: string };
} & (
  | { story: 'istanbul' }
  | {
      story: 'day-list';
      photo: { src: string; alt: string; caption: string; credit?: typeof ferryPierCredit };
      days: readonly ExampleDay[];
    }
);

export const journeyExamples: Record<TripStyle, JourneyExample> = {
  culture: {
    label: 'Culture',
    sample: 'istanbul-3-days',
    title: 'Three days in Istanbul',
    duration: '3 days',
    audience: 'First-time visitors',
    focus: 'History and neighbourhoods',
    pace: 'Unhurried, with room for breaks',
    brief: 'We want to see the old city and spend time in the neighbourhoods.',
    decision: 'Keep the old-city sights together. Choose Karaköy for time in several neighbourhoods or Sultanahmet for shorter walks to the historic sights.',
    guide: { href: '/blog/3-days-in-istanbul-itinerary', label: 'Read the full Istanbul route' },
    story: 'istanbul',
  },
  food: {
    label: 'Food',
    sample: 'istanbul-food-days',
    title: 'Three days around Istanbul’s tables',
    duration: '3 days',
    audience: 'Travellers who plan around meals',
    focus: 'Markets and neighbourhood cooking',
    pace: 'One neighbourhood at a time',
    brief: 'We want to explore markets, sit down for meals and leave time to wander.',
    decision: 'Build each day around one neighbourhood and one meal. Confirm dietary needs with the venues and leave time to enjoy the places in between.',
    guide: { href: '/blog/istanbul-food-guide', label: 'Read the Istanbul food guide' },
    story: 'day-list',
    photo: { src: '/images/home/turkish-breakfast.jpg', alt: 'A Turkish breakfast table with olives, eggs, cheeses and bread', caption: 'A Turkish breakfast spread' },
    days: [
      { title: 'Breakfast in Beşiktaş', plan: 'Start with a long breakfast and leave time to browse the neighbourhood market.' },
      { title: 'Kadıköy market and lunch', plan: 'Make the market and lunch at a neighbourhood lokanta the centre of the day.' },
      { title: 'An evening in Karaköy', plan: 'Keep the afternoon free and make a shared meze dinner the main plan for the evening.' },
    ],
  },
  coast: {
    label: 'Coast',
    sample: 'kas-3-days',
    title: 'Three slower days in Kaş',
    duration: '3 days',
    audience: 'Travellers who want time by the water',
    focus: 'One harbour town and optional outings',
    pace: 'Slow, with an open afternoon',
    brief: 'We’d like somewhere by the sea, with as few transfers as possible.',
    decision: 'Stay near Kaş harbour for all three days. Keep an afternoon open and have a choice on land ready if a boat outing to Kekova doesn’t suit the day.',
    guide: { href: '/blog/kas-kalkan-turkey-guide', label: 'Read the Kaş and Kalkan guide' },
    story: 'day-list',
    photo: { src: '/images/dest/kas.jpg', alt: 'Sailboats in the harbour of Kaş beneath hillside houses', caption: 'Kaş harbour, Lycian Coast' },
    days: [
      { title: 'Settle in by the harbour', plan: 'Explore the old-town lanes on foot and stay close to your base for dinner.' },
      { title: 'Leave the afternoon open', plan: 'Plan a short outing in the morning and keep time for a late lunch or the waterfront.' },
      { title: 'Choose the boat or the old town', plan: 'Consider Kekova if conditions suit. On land, pair Antiphellos Ancient Theatre with time in the old town.' },
    ],
  },
  family: {
    label: 'Family',
    sample: 'istanbul-car-free-family',
    title: 'Four car-free days in Istanbul',
    duration: '4 days',
    audience: 'Families travelling without a rental car',
    focus: 'Trams, ferries and neighbourhoods',
    pace: 'One main outing a day',
    brief: 'We’ll be travelling with children and want to get around without renting a car.',
    decision: 'Choose one base near the T1 tram in Sirkeci or Sultanahmet. Check the actual walk with a pushchair and keep a nearby outing ready if ferries change.',
    guide: { href: '/blog/car-free-family-itinerary-turkey', label: 'Read the car-free family guide' },
    story: 'day-list',
    photo: { src: '/images/home/kadikoy-ferry-pier.webp', alt: 'The historic Kadıköy ferry pier from the water', caption: 'Kadıköy ferry pier, Istanbul', credit: ferryPierCredit },
    days: [
      { title: 'One old-city sight', plan: 'Pick a main stop in Sultanahmet and leave the afternoon free for rest.' },
      { title: 'Sirkeci and the waterfront', plan: 'Use the tram for part of the route and shorten the walk if the group needs a break.' },
      { title: 'A ferry to Kadıköy', plan: 'Make the crossing itself part of the outing and stop near the market for lunch.' },
      { title: 'A day to use as you like', plan: 'Choose another neighbourhood along the tram or return to a place the family enjoyed.' },
    ],
  },
};
