import fs from 'node:fs';
import path from 'node:path';

// Real records of The ITO List. One JSON file per place in content/ito-list.
// Nothing here is a score. Every statement is filed under who made it: an
// independent source, the place itself, or "we do not know yet".

export type ListCategory = 'hair' | 'dental' | 'hotel' | 'restaurant' | 'transfer';
export type ListTier = 'list' | 'reviewed';
export type CheckStatus = 'verified' | 'stated' | 'partial' | 'open';
export type ListSource = { label: string; url: string | null };

export type ListEntry = {
  id: string;
  category: ListCategory;
  name: string;
  kind: string;
  city: string;
  district: string;
  tier: ListTier;
  officialUrl: string | null;
  summary: string;
  independent: { text: string; source: ListSource }[];
  own: { text: string }[];
  ownSource: ListSource | null;
  unknowns: string[];
  ask: string[];
  facts: [string, string][];
  checks: { id: string; label: string; question: string; status: CheckStatus; note: string }[];
  reviews: { platform: string; url: string }[];
  checkedISO: string;
};

export type ScanCategory = {
  category: ListCategory;
  city: string;
  examined: number;
  published: number;
  onList: number;
  reviewed: number;
  pending: number;
  pendingNote?: string;
  eliminated: { reason: string; count: number }[];
};
export type Scan = { updatedISO: string; note: string; categories: ScanCategory[] };

const DIR = path.join(process.cwd(), 'content', 'ito-list');

export const listCategories: { id: ListCategory; label: string; singular: string; lede: string; clinical: boolean }[] = [
  { id: 'hair', label: 'Hair transplant', singular: 'clinic', lede: 'Surgeons and clinics in Istanbul, checked against five questions.', clinical: true },
  { id: 'dental', label: 'Dental', singular: 'clinic', lede: 'Dental clinics, checked against the same five questions.', clinical: true },
  { id: 'hotel', label: 'Hotels', singular: 'hotel', lede: 'Places to stay that an independent selection has already singled out.', clinical: false },
  { id: 'restaurant', label: 'Restaurants', singular: 'restaurant', lede: 'Tables in an independent guide, with a check on whether locals eat there.', clinical: false },
  { id: 'transfer', label: 'VIP transfers', singular: 'transfer company', lede: 'Transfer companies, checked for permits and a fixed written price.', clinical: false },
];

export const tierLabel: Record<ListTier, string> = { list: 'On the ITO List', reviewed: 'Reviewed' };
export const tierMeaning: Record<ListTier, string> = {
  list: 'Every entry question has been confirmed from a source we can cite.',
  reviewed: 'We have read the public record. At least one entry question is still open.',
};
export const statusLabel: Record<CheckStatus, string> = {
  verified: 'Confirmed independently',
  stated: 'Stated by the place itself',
  partial: 'Partly checked',
  open: 'Not confirmed yet',
};

let cache: ListEntry[] | undefined;

export function getListEntries(): ListEntry[] {
  if (!cache) {
    cache = fs
      .readdirSync(DIR)
      .filter((file) => file.endsWith('.json') && !file.startsWith('_'))
      .map((file) => JSON.parse(fs.readFileSync(path.join(DIR, file), 'utf8')) as ListEntry)
      .sort((a, b) => a.name.localeCompare(b.name, 'en'));
  }
  return cache;
}

export function getListEntry(id: string): ListEntry | undefined {
  return getListEntries().find((entry) => entry.id === id);
}

export function getScan(): Scan {
  return JSON.parse(fs.readFileSync(path.join(DIR, '_scan.json'), 'utf8')) as Scan;
}

export function formatChecked(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
