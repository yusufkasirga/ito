/** Deterministic English retrieval. Scores describe text relevance, not editorial quality. */
export type SearchDocument = {
  slug: string;
  title: string;
  excerpt?: string;
  searchText?: string;
  searchKeywords?: string;
  topic?: string;
};

export function normalizeGuideSearch(value: string): string {
  return value.normalize('NFKD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/ı/g, 'i').replace(/\bturkey\b/g, 'turkiye');
}

// Small, explicit equivalences help ordinary questions without treating unrelated
// procedures, countries or clinical conditions as interchangeable.
const WORD_GROUPS = [
  ['istanbulkart', 'istanbulcard'],
  ['read', 'reads', 'reading'],
  ['apply', 'applying', 'application', 'applications'],
  ['verify', 'verified', 'verifying', 'verification', 'check', 'checking'],
  ['authentic', 'authenticity', 'genuine', 'traceability'],
  ['licence', 'license', 'licensed', 'licenced', 'licensing', 'credentials', 'credential'],
  ['cost', 'costs', 'price', 'prices', 'pricing', 'budget', 'budgeting', 'expense', 'expenses', 'spend', 'spending'],
  ['stay', 'stays', 'staying', 'hotel', 'hotels', 'accommodation', 'lodging', 'base'],
  ['transport', 'transportation', 'transfer', 'transfers', 'commute'],
  ['clinic', 'clinics', 'provider', 'providers'],
  ['dental', 'dentist', 'dentists', 'dentistry', 'teeth', 'tooth'],
  ['safe', 'safety', 'security'],
  ['woman', 'women', 'female'],
  ['flight', 'flights', 'flying', 'fly'],
  ['delay', 'delayed', 'delays', 'delaying'],
  ['pay', 'paying', 'payment', 'payments'],
  ['cash', 'currency', 'money'],
  ['recover', 'recovery', 'recovering', 'aftercare'],
  ['combine', 'combining', 'combined', 'plus', 'together'],
  ['closure', 'closures', 'closes', 'closed', 'closing'],
  ['uk', 'british', 'britain'],
  ['usa', 'american', 'us'],
  ['1', 'one'], ['2', 'two'], ['3', 'three'], ['4', 'four'], ['5', 'five'],
  ['6', 'six'], ['7', 'seven'], ['8', 'eight'], ['9', 'nine'], ['10', 'ten'],
] as const;
const EQUIVALENTS = new Map<string, string>(WORD_GROUPS.flatMap((group) => group.map((word) => [word, group[0]])));
const STOP_WORDS = new Set(('a an the s t i me my mine we our ours you your yours it its they their this that these those ' +
  'is are am was were be been being do does did have has had can could should would will may might ' +
  'how what which where when why whether who whom whose to of in on at by for from into with without ' +
  'and or but if than as so about through during after before then also just really please ' +
  'need needs needing want wants looking find know tell use get getting go going visit visiting come coming much happen happens').split(/\s+/));

function wordForm(word: string) {
  if (EQUIVALENTS.has(word)) return EQUIVALENTS.get(word)!;
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.length > 3 && word.endsWith('s') && !/(ss|us|is)$/.test(word)) return word.slice(0, -1);
  return word;
}

export function guideSearchWords(value: string): string[] {
  const plain = normalizeGuideSearch(value).replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/https?:\/\/\S+/g, ' ');
  return (plain.match(/[\p{Letter}\p{Number}]+/gu) ?? []).map(wordForm);
}

export function guideQueryTerms(value: string): string[] {
  const raw = normalizeGuideSearch(value).match(/[\p{Letter}\p{Number}]+/gu) ?? [];
  const terms = [...new Set(raw.filter((word) => !STOP_WORDS.has(word)).map(wordForm))];
  // Country names add little to a more specific Türkiye question, but remain
  // searchable when they are the only subject supplied.
  return terms.length > 1 ? terms.filter((word) => word !== 'turkiye') : terms;
}

type PreparedDocument = {
  titleWords: string[]; title: Set<string>; slug: Set<string>; excerpt: Set<string>; keywords: Set<string>; body: Set<string>;
};
const prepared = new WeakMap<SearchDocument, PreparedDocument>();

function prepare(entry: SearchDocument): PreparedDocument {
  const cached = prepared.get(entry);
  if (cached) return cached;
  const titleWords = guideSearchWords(entry.title);
  const document = {
    titleWords, title: new Set(titleWords), slug: new Set(guideSearchWords(entry.slug)),
    excerpt: new Set(guideSearchWords(entry.excerpt ?? '')), keywords: new Set(guideSearchWords(entry.searchKeywords ?? '')),
    body: new Set(guideSearchWords(entry.searchText ?? '')),
  };
  prepared.set(entry, document);
  return document;
}

// Route clearly phrased practical questions to the page that covers them. A
// curated result must still be present in the active collection and topic.
function directGuideSlug(query: string): string | undefined {
  const words = normalizeGuideSearch(query).replace(/[^\p{Letter}\p{Number}]+/gu, ' ');
  const asksAboutITO = /\b(?:ito|itinerary of turkiye)\b/.test(words);
  const privatePlanning = /\bprivate (?:itinerary|travel|trip|journey) (?:planning|planner|advice)\b/.test(words);
  const asksAboutFees = /\b(?:fees?|prices?|pricing|costs?|charges?|how much|pay)\b/.test(words);

  if (asksAboutITO && /\b(?:commissions?|referrals?|funds?|who pays)\b/.test(words)) return 'standard';
  if ((asksAboutITO || privatePlanning) && asksAboutFees) return 'how-we-work';

  const foreignPlace = /\b(?:in|while visiting|when visiting|(?:number|help) for) (?!(?:turkiye|istanbul|ankara|antalya|izmir|bodrum|cappadocia|an?|the|ambulance|police|fire|emergency)\b)\p{Letter}/u.test(words);
  const lostPassport = /\bpassport\b/.test(words) && /\b(?:lost|losing|stolen|missing)\b/.test(words);
  const urgentNumber = /\b(?:emergency (?:number|phone)|urgent help|112)\b/.test(words)
    || /\b(?:number|how (?:can|do) i call)\b.*\b(?:ambulance|police|fire service|emergency services)\b/.test(words);
  if (!foreignPlace && (lostPassport || urgentNumber)) return 'urgent-help';

  const overnightArrival = /\bistanbul\b/.test(words)
    && /\b(?:midnight|late night|after dark|[1-5] ?am)\b/.test(words)
    && /\b(?:airport|flight|arrival|arrive|arriving|arrives|land|lands|landing)\b/.test(words);
  if (overnightArrival) return 'late-night-arrival-istanbul';

  // Preserve explicit transport exclusions: removing "without" as a stop word
  // must not turn a no-flight itinerary request into a flight recommendation.
  const noFlightRoute = /\bturkiye\b/.test(words)
    && /\b(?:travel|route|itinerary|trip|around)\b/.test(words)
    && /\b(?:(?:without|no|avoid|avoiding|skip|skipping) (?:domestic )?flights?|flight free|no fly)\b/.test(words);
  if (noFlightRoute) return 'no-fly-turkey-itinerary';
}

export function rankGuideSearch<T extends SearchDocument>(entries: readonly T[], query: string): T[] {
  const terms = guideQueryTerms(query);
  if (!terms.length) return [];
  const directSlug = directGuideSlug(query);
  const directEntry = directSlug ? entries.find((entry) => entry.slug === directSlug) : undefined;
  const hasDuration = terms.some((term) => /^\d+$/.test(term)) && terms.some((term) => /^(day|week|month|year|night)$/.test(term));
  const optional = new Set(hasDuration ? terms.filter((term) => /^\d+$/.test(term) || /^(day|week|month|year|night)$/.test(term)) : []);
  const required = terms.filter((term) => !optional.has(term));
  const requiredTerms = required.length ? required : terms;
  const documents = entries.map((entry, order) => ({ entry, order, ...prepare(entry) }));
  const includes = (document: (typeof documents)[number], term: string) => document.title.has(term) || document.slug.has(term) || document.excerpt.has(term) || document.keywords.has(term) || document.body.has(term);
  const frequency = new Map(terms.map((term) => [term, documents.filter((document) => includes(document, term)).length]));
  // A wholly unknown meaningful word remains a true no-result state. We do not
  // silently drop it and pretend that a broader page answers the question.
  if (requiredTerms.some((term) => !frequency.get(term))) return directEntry ? [directEntry] : [];
  const phrase = terms.join(' ');
  const airportTransportQuery = terms.includes('airport') && (terms.includes('transport') || /\b(?:get|travel|drive|ride)\s+(?:from|to)\b/.test(normalizeGuideSearch(query)));
  const clinicalQuery = terms.some((term) => /^(medical|health|clinic|dental|implant|hair|transplant|surgeon|surgery|recovery|recover|rhinoplasty|ivf|patient)$/.test(term));
  const businessQuery = terms.some((term) => /^(business|property|relocation|investment|citizenship|company|corporate)$/.test(term));
  const hasStrongField = (document: (typeof documents)[number], term: string) => document.title.has(term) || document.slug.has(term) || document.excerpt.has(term) || document.keywords.has(term);
  const ranked = documents.filter((document) => document.entry !== directEntry && requiredTerms.every((term) => includes(document, term)) && requiredTerms.filter((term) => hasStrongField(document, term)).length >= (requiredTerms.length >= 4 ? 2 : 1)).map((document) => {
    const score = terms.reduce((total, term) => {
      const idf = 1 + Math.log(1 + documents.length / (1 + frequency.get(term)!));
      const weight = (document.title.has(term) ? 12 : 0) + (document.slug.has(term) ? 6 : 0) + (document.keywords.has(term) ? 6 : 0) + (document.excerpt.has(term) ? 4 : 0) + (document.body.has(term) ? 1 : 0);
      return total + idf * weight * (optional.has(term) ? .2 : 1);
    }, 0);
    const title = document.titleWords.join(' ');
    const phraseScore = title === phrase ? 50 : title.startsWith(`${phrase} `) ? 30 : title.includes(phrase) ? 12 : 0;
    // A question's main subject matters more than incidental words in a long
    // body. Broad travel questions should not be led by clinical/relocation pages.
    const intentScore = (terms.includes('cost') && document.title.has('cost') ? 45 : 0)
      + (terms.includes('cost') && document.title.has('trip') ? 35 : 0)
      + (terms.includes('airport') && document.title.has('airport') ? 32 : 0)
      + (airportTransportQuery && document.title.has('airport') && document.title.has('transport') ? 40 : 0)
      + (terms.includes('clinic') && terms.includes('licence') && document.title.has('clinic') ? 22 : 0)
      + (terms.includes('delay') && terms.includes('stay') && /\b(arrival|airport|transfer|late.night)\b/.test(normalizeGuideSearch(document.entry.title)) ? 45 : 0)
      + (terms.includes('authentic') && (document.title.has('authentic') || document.keywords.has('authentic')) ? 35 : 0);
    const specialistPenalty = (!clinicalQuery && (document.entry.topic === 'health' || /\b(medical|surgery|surgical|dental|transplant|post.op|rhinoplasty|bariatric|facelift|recovery|aftercare)\b/.test(normalizeGuideSearch(document.entry.title))) ? 55 : 0)
      + (!businessQuery && (document.entry.topic === 'business' || /\b(relocat\w*|property|citizenship|investment|corporate|cost of living)\b/.test(normalizeGuideSearch(document.entry.title))) ? 45 : 0);
    const unrequestedSpecialty = [
      ['dental'], ['hair', 'transplant'], ['surgery', 'rhinoplasty', 'facelift', 'bariatric'],
      ['golf'], ['gulet', 'yacht', 'charter', 'sailing'], ['wedding', 'honeymoon', 'proposal'], ['layover', 'touristanbul'],
    ].reduce((penalty, group) => penalty + (group.some((word) => document.title.has(word)) && !group.some((word) => terms.includes(word)) ? 28 : 0), 0);
    return { ...document, score: score + phraseScore + intentScore - specialistPenalty - unrequestedSpecialty };
  }).sort((a, b) => b.score - a.score || a.order - b.order).map(({ entry }) => entry);
  return directEntry ? [directEntry, ...ranked] : ranked;
}
