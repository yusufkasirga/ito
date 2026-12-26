import { formatChecked, getListEntries, listCategories, statusLabel, tierLabel } from '@/lib/ito-list';
import type { DuelGroup } from './ListDuel';

/** Labels of the comparison in another language. The notes on each place stay as recorded, in English. */
export type DuelLabels = {
  category: (id: string) => string | undefined;
  tier: Record<string, string>;
  status: Record<string, string>;
  check: (category: string, id: string) => { label: string; question: string } | undefined;
  date: (iso: string) => string;
};

/** The ITO List, grouped by category, in the shape the comparison reads. Server only. */
export function getDuelGroups(labels?: DuelLabels): DuelGroup[] {
  const all = getListEntries();
  return listCategories
    .map((category) => ({ category, entries: all.filter((entry) => entry.category === category.id) }))
    .filter((item) => item.entries.length >= 2)
    .map(({ category, entries }) => ({
      id: category.id,
      label: labels?.category(category.id) ?? category.label,
      entries: entries.map((entry) => ({
        id: entry.id,
        name: entry.name,
        kind: entry.kind,
        place: `${entry.district}, ${entry.city}`,
        tier: labels?.tier[entry.tier] ?? tierLabel[entry.tier],
        checked: labels ? labels.date(entry.checkedISO) : formatChecked(entry.checkedISO),
        price: entry.facts.find(([label]) => label === 'Price')?.[1] ?? null,
        ask: entry.ask[0] ?? null,
        checks: entry.checks.map((check) => ({ ...check, ...labels?.check(category.id, check.id), statusLabel: labels?.status[check.status] ?? statusLabel[check.status] })),
      })),
    }));
}
