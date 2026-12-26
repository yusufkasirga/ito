import { formatChecked, getListEntries, listCategories, statusLabel, tierLabel } from '@/lib/ito-list';
import type { DuelGroup } from './ListDuel';

/** The ITO List, grouped by category, in the shape the comparison reads. Server only. */
export function getDuelGroups(): DuelGroup[] {
  const all = getListEntries();
  return listCategories
    .map((category) => ({ category, entries: all.filter((entry) => entry.category === category.id) }))
    .filter((item) => item.entries.length >= 2)
    .map(({ category, entries }) => ({
      id: category.id,
      label: category.label,
      entries: entries.map((entry) => ({
        id: entry.id,
        name: entry.name,
        kind: entry.kind,
        place: `${entry.district}, ${entry.city}`,
        tier: tierLabel[entry.tier],
        checked: formatChecked(entry.checkedISO),
        price: entry.facts.find(([label]) => label === 'Price')?.[1] ?? null,
        ask: entry.ask[0] ?? null,
        checks: entry.checks.map((check) => ({ ...check, statusLabel: statusLabel[check.status] })),
      })),
    }));
}
