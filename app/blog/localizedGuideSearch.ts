import { getBlogEntries, type BlogLocale } from './blogCatalog';

function normalize(text: string, locale: BlogLocale) {
  return text.toLocaleLowerCase(locale).normalize('NFD').replace(/\p{Mark}/gu, '')
    .normalize('NFC').replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
}

export function getLocalizedGuideListing(locale: BlogLocale, input?: string | string[]) {
  const query = (Array.isArray(input) ? input[0] : input)?.trim().slice(0, 160) ?? '';
  const entries = getBlogEntries(locale);
  if (!query) return { query, entries };
  const terms = normalize(query, locale).split(' ').filter(Boolean);
  return {
    query,
    entries: terms.length ? entries.filter((entry) => {
      const text = normalize(`${entry.title} ${entry.excerpt} ${entry.category}`, locale);
      return terms.every((term) => text.includes(term));
    }) : [],
  };
}
