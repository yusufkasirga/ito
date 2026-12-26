import { notFound } from 'next/navigation';
import { getBlogEntries, localeFromPath } from '@/app/(en)/blog/blogCatalog';
import LocalizedBlogIndex from '@/app/(en)/blog/LocalizedBlogIndex';
import { contentIndexMetadata } from '@/app/(en)/blog/contentPresentation';
import { getLocalizedGuideListing } from '@/app/(en)/blog/localizedGuideSearch';

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string | string[] }>;
};
const paths = ['zh-cn', 'ko', 'es'];

export function generateStaticParams() {
  return paths.filter((path) => getBlogEntries(localeFromPath(path)!).length).map((locale) => ({ locale }));
}

export async function generateMetadata({ params, searchParams }: Props) {
  const { locale: path } = await params;
  const locale = localeFromPath(path);
  if (!locale || !paths.includes(path) || !getBlogEntries(locale).length) notFound();
  const indexMetadata = contentIndexMetadata(locale);
  const { query } = getLocalizedGuideListing(locale, (await searchParams).q);
  return query ? {
    ...indexMetadata, robots: { index: false, follow: true },
    alternates: { canonical: indexMetadata.alternates?.canonical },
  } : indexMetadata;
}

export default async function BlogPage({ params, searchParams }: Props) {
  const { locale: path } = await params;
  const locale = localeFromPath(path);
  if (!locale || !paths.includes(path) || !getBlogEntries(locale).length) notFound();
  return <LocalizedBlogIndex locale={locale} {...getLocalizedGuideListing(locale, (await searchParams).q)} />;
}
