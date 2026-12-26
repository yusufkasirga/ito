export type StaticPage = Readonly<{ path: string; sitemap: 'static' | 'collection' | false; why?: string }>;
export const STATIC_PAGES: readonly StaticPage[];
export const PRIVATE_PREFIXES: readonly string[];
export const LANGUAGE_GROUPS: ReadonlyArray<Readonly<Record<string, string>>>;
export function sitemapStaticPaths(): string[];
