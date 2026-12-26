/**
 * Guides that covered the same question as another guide and were folded into it.
 * The source record stays in its collection; it is no longer published and its
 * URL redirects permanently. Before adding a pair, move what the source had and
 * the target lacked into the target. The exception is a target in content/blog:
 * those articles are fact-checked and translated as a set, so nothing unverified
 * is added to them. English only: other locales keep their own pages.
 * scripts/blog/aliases.test.mjs lists pairs that must stay separate.
 */
export const GUIDE_MERGES = Object.freeze([
  ['/blog/best-time-to-visit-turkey', '/blog/best-time-to-visit-turkiye-month-by-month'],
  ['/blog/turkey-visa-travel-requirements-2026', '/blog/turkey-visa-requirements-2026'],
  ['/blog/cappadocia-hot-air-balloon-guide', '/blog/cappadocia-hot-air-balloon-2026'],
  ['/blog/where-to-stay-in-cappadocia', '/blog/cappadocia-where-to-stay-base-town'],
  ['/blog/7-day-turkey-itinerary-istanbul-cappadocia', '/blog/7-day-turkey-itinerary'],
  ['/blog/istanbul-public-transport-tourist-guide', '/blog/istanbul-public-transport-guide'],
  ['/blog/cost-of-living-turkey-foreigners-2026', '/blog/cost-of-living-turkey-2026'],
  ['/blog/thermal-spas-in-turkey', '/blog/turkiye-thermal-towns-winter-break'],
  ['/blog/best-ski-resort-in-turkey', '/blog/turkiye-ski-resort-choice-winter-2026-27'],
  ['/blog/medical-travel-insurance-turkey', '/services/medical-complication-insurance-turkey'],
  ['/blog/medical-tourism-insurance-complications-coverage', '/services/medical-complication-insurance-turkey'],
  ['/services/verify-turkish-dentist-tdb', '/blog/verify-dentist-turkey'],
].map(([from, to]) => Object.freeze({ from, to })));

const MERGED = new Map(GUIDE_MERGES.map(({ from, to }) => [from, to]));

/** The guide a merged path now lives in, or undefined when the path is still its own page. */
export function mergedInto(path) {
  return MERGED.get(path);
}

export function getGuideMergeRedirects() {
  return GUIDE_MERGES.flatMap(({ from, to }) => {
    const sources = from.startsWith('/blog/') ? [from, from.replace('/blog/', '/blogs/')] : [from];
    return sources.map((source) => ({ source, destination: to, permanent: true }));
  });
}
