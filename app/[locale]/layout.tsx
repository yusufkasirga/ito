import RootDocument, { rootViewport } from '@/app/_root/RootDocument';
import { rootMetadata } from '@/lib/seo/root-metadata';
import { DEFAULT_LOCALE, getLocale, liveLocales } from '@/lib/i18n/locales.mjs';

export const viewport = rootViewport;
export const metadata = rootMetadata;

// Root layout of every language that is served from a URL prefix and has no
// hand-written folder of its own (German and Russian keep theirs for now).
// A language opens here when its status in lib/i18n/locales.mjs becomes 'live'.
export function generateStaticParams() {
  return liveLocales().filter((language) => language.code !== DEFAULT_LOCALE).map((language) => ({ locale: language.code }));
}

export default async function LocaleRootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  // An unknown or unopened language still gets a document, in English, so the
  // page below can answer with the 404 page (not-found.tsx).
  const language = getLocale(locale);
  return <RootDocument locale={language?.status === 'live' ? language.code : DEFAULT_LOCALE}>{children}</RootDocument>;
}
