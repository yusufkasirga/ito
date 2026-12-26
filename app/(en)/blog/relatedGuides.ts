import { getLibraryArticles } from '@/lib/library-content.mjs';
import { getGuideTopic } from '@/lib/guide-topics';
import { getBlogEntries, type BlogEntry } from './blogCatalog';

/** How many related guides an English article shows before orphan guides are attached. */
const RELATED_COUNT = 6;
/** Upper bound once guides that nothing else links to have been attached. */
const RELATED_LIMIT = 8;

const STOP_WORDS = new Set([
  'turkey', 'turkiye', 'türkiye', 'turkish', 'guide', 'guides', 'planning', 'plan', 'travel', 'trip', 'visit', 'visiting',
  'the', 'and', 'for', 'with', 'your', 'how', 'what', 'when', 'where', 'which', 'can', 'you', 'should', 'does', 'from',
  'into', 'are', 'best', 'tips', 'vs', '2025', '2026', '2027', 'day', 'days',
]);

type Node = { entry: BlogEntry; href: string; topic: string; terms: Set<string>; context: Set<string> };

function words(text: string): string[] {
  return text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .split(/[^\p{Letter}\p{Number}]+/u).filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

let graph: { nodes: Node[]; related: Map<string, BlogEntry[]> } | undefined;

/**
 * Every English guide: the /blog catalog plus the library guides that live
 * under /services and /destinations. The second group has no listing of its
 * own, so related cards are how readers and crawlers reach it.
 */
function guideNodes(): Node[] {
  const blog = getBlogEntries('en').map((entry) => ({ ...entry, href: `/blog/${entry.slug}` }));
  const references = [...getLibraryArticles('services'), ...getLibraryArticles('destinations')].map((article): BlogEntry => ({
    source: 'library', slug: article.slug, title: article.title, category: article.category,
    excerpt: article.metaDescription, cover: article.cover, primaryImage: article.cover, textOnly: article.textOnly,
    accent: '#10243a', dateISO: article.dateISO, updatedISO: article.updatedISO, readTime: article.readTime,
    href: article.plannedPath,
  }));
  return [...blog, ...references].map((entry) => {
    const terms = new Set(words(`${entry.slug} ${entry.title}`));
    return {
      entry, href: entry.href!, topic: getGuideTopic(entry).id, terms,
      context: new Set(words(`${entry.excerpt} ${entry.metaDescription ?? ''}`).filter((word) => !terms.has(word))),
    };
  });
}

/** Rare words say more about a guide than common ones, so shared terms are weighted by rarity. */
function termWeights(nodes: Node[]): Map<string, number> {
  const frequency = new Map<string, number>();
  for (const node of nodes) for (const term of new Set([...node.terms, ...node.context])) frequency.set(term, (frequency.get(term) ?? 0) + 1);
  return new Map([...frequency].map(([term, count]) => [term, Math.log(nodes.length / count)]));
}

function relevance(a: Node, b: Node, weight: Map<string, number>): number {
  let score = 0;
  for (const term of a.terms) {
    if (b.terms.has(term)) score += 3 * weight.get(term)!;
    else if (b.context.has(term)) score += weight.get(term)!;
  }
  for (const term of a.context) {
    if (b.terms.has(term)) score += weight.get(term)!;
    else if (b.context.has(term)) score += 0.3 * weight.get(term)!;
  }
  if (!score) return 0;
  return score + (a.topic === b.topic ? 3 : 0) + Number(a.entry.category === b.entry.category);
}

function build() {
  const nodes = guideNodes();
  const weight = termWeights(nodes);
  const inbound = new Map<string, number>(nodes.map((node) => [node.href, 0]));
  const picks = new Map<string, Node[]>();
  for (const node of nodes) {
    const chosen = nodes
      .filter((candidate) => candidate !== node)
      .map((candidate, order) => ({ candidate, order, score: relevance(node, candidate, weight) }))
      .filter(({ score }) => score > 0)
      // Relevance leads; among similar guides, prefer the one fewer pages already link to.
      .map((item) => ({ ...item, rank: item.score - Math.min(inbound.get(item.candidate.href)!, 8) * 0.75 }))
      .sort((a, b) => b.rank - a.rank || a.order - b.order)
      .slice(0, RELATED_COUNT)
      .map(({ candidate }) => candidate);
    for (const candidate of chosen) inbound.set(candidate.href, inbound.get(candidate.href)! + 1);
    picks.set(node.href, chosen);
  }
  // A guide that no other guide chose is attached to its closest match that still has room.
  for (const orphan of nodes.filter((node) => !inbound.get(node.href))) {
    const host = nodes
      .filter((candidate) => candidate !== orphan && picks.get(candidate.href)!.length < RELATED_LIMIT)
      .map((candidate, order) => ({ candidate, order, score: relevance(orphan, candidate, weight) }))
      .sort((a, b) => b.score - a.score || picks.get(a.candidate.href)!.length - picks.get(b.candidate.href)!.length || a.order - b.order)[0];
    if (host) picks.get(host.candidate.href)!.push(orphan);
  }
  const related = new Map([...picks].map(([href, chosen]) => [href, chosen.map(({ entry }) => entry)]));
  return { nodes, related };
}

/** Related English guides for the page at `href`; curated slugs under /blog come first. */
export function relatedGuides(href: string, curated: string[] = []): BlogEntry[] {
  graph ??= build();
  const automatic = graph.related.get(href) ?? [];
  if (!curated.length) return automatic;
  const byHref = new Map(graph.nodes.map((node) => [node.href, node.entry]));
  const first = curated.flatMap((slug) => byHref.get(`/blog/${slug}`) ?? []).filter((entry) => entry.href !== href);
  const seen = new Set(first.map((entry) => entry.href));
  return [...first, ...automatic.filter((entry) => !seen.has(entry.href))].slice(0, Math.max(RELATED_COUNT, automatic.length));
}

/** Guides that name a place in their URL or title, for the destination page of that place. */
export function guidesForPlace(slug: string, name: string, exclude: readonly string[] = [], limit = 12): { label: string; href: string }[] {
  graph ??= build();
  const place = new Set([...words(slug.replace(/-/g, ' ')), ...words(name)]);
  if (!place.size) return [];
  const skip = new Set([...exclude, `/destinations/${slug}`]);
  return graph.nodes
    .filter((node) => !skip.has(node.href) && node.topic !== 'business' && node.topic !== 'health' && [...place].every((term) => node.terms.has(term)))
    // Guides with the place in their URL are about it; a title mention alone ranks after them.
    .map((node, order) => ({ node, order, inSlug: [...place].every((term) => node.entry.slug.includes(term)) }))
    .sort((a, b) => Number(b.inSlug) - Number(a.inSlug) || a.order - b.order)
    .slice(0, Math.max(0, limit))
    .map(({ node }) => node)
    .map((node) => ({ label: node.entry.title, href: node.href }));
}
