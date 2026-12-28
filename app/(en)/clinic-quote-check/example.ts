/**
 * The worked example on /clinic-quote-check. Everything here is invented: no
 * clinic, doctor or customer is behind it, and the page says so next to it.
 * Keep it that way. The price and the claims match the short example on the
 * home page (`why` in lib/i18n/home/en.ts).
 *
 * The reading comments on the text of the offer only. It never judges a
 * clinic, a treatment or a result, and names no provider.
 */
export type OfferLine = { id: number; text: string };

export const offerIntro = 'Hello my friend! Thank you for your message. Our special offer for you:';

export const offerLines: OfferLine[] = [
  { id: 1, text: 'Hair transplant in Istanbul, maximum grafts' },
  { id: 2, text: 'Performed by our expert medical team' },
  { id: 3, text: 'All inclusive: hotel, transfers, medication' },
  { id: 4, text: 'Total price $1,990 (normal price $3,200)' },
  { id: 5, text: 'Lifetime guarantee with certificate' },
  { id: 6, text: '$500 deposit to hold your date. Only 3 places left this month!' },
];

export const summary = 'The price is clear. Who treats you, what the deposit commits you to and what the guarantee covers are not. We would not pay the deposit until the clinic has answered the three questions below.';

export const missing = [
  { title: 'The clinic’s legal name and address', text: 'You need both to look the clinic up in the Ministry of Health’s list of authorised facilities.' },
  { title: 'The doctor’s name', text: 'And which steps that doctor does in person.' },
  { title: 'The terms of the deposit', text: 'Is it refunded if you change the date, or if the doctor advises against the treatment?' },
  { title: 'What happens once you are home', text: 'Who answers you, how, and for how many months.' },
];

/** `line` is the number of the offer line it is about. */
export const unclear = [
  { line: 1, quote: 'Maximum grafts', text: 'How many, and who decides? The offer gives no number and does not say whether the price changes with it.' },
  { line: 2, quote: 'Expert medical team', text: 'A team is not a name. This line does not tell you who is in the room.' },
  { line: 3, quote: 'All inclusive', text: 'How many nights, which journeys, which medication? Tests and later check-ups are not mentioned.' },
  { line: 4, quote: 'Normal price $3,200', text: 'A crossed-out price says nothing about the service. Compare totals, not savings.' },
  { line: 5, quote: 'Lifetime guarantee', text: 'What does it cover, and who pays for the flight and hotel if you have to come back?' },
  { line: 6, quote: 'Only 3 places left', text: 'This is pressure, not information. Ask until which date the price is valid.' },
];

export const questions = [
  'What is the clinic’s legal name and address, and which doctor will treat me? Please write the doctor’s full name and the steps the doctor does in person.',
  'What exactly does $1,990 include: number of hotel nights, transfers, tests, medication and follow-up? What could cost extra?',
  'Is the $500 deposit refunded if I change the date or the doctor advises against the treatment? And what does the guarantee cover? Please send both in writing.',
];

export const dentalChecks = [
  { title: 'A price per tooth, not one total', text: 'Which teeth, which treatment on each, and what each line costs.' },
  { title: 'The material or implant brand, by name', text: 'A dentist at home may need to know it later.' },
  { title: 'How many trips', text: 'Implants are often planned over two visits. Does the price cover both?' },
  { title: 'What the warranty leaves out', text: 'Many cover the repair but not the flight and the hotel.' },
];
