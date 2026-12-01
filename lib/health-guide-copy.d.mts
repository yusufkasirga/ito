type ReviewBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'ul' | 'ol'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'figure'; src: string; alt: string };

export function removePaidHealthOffers(text: string): string;
export function healthGuideDescription(text: string): string;
export function healthGuideFaq(faq: { q: string; a: string }[]): { q: string; a: string }[];
export function healthGuideBlocks<T extends ReviewBlock>(blocks: T[]): T[];
