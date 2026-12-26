import { notFound } from 'next/navigation';
import { getBlogEntries } from '@/app/(en)/blog/blogCatalog';
import LocalizedBlogIndex from '@/app/(en)/blog/LocalizedBlogIndex';
import { contentIndexMetadata } from '@/app/(en)/blog/contentPresentation';
import { getLocalizedGuideListing } from '@/app/(en)/blog/localizedGuideSearch';

type Props = { searchParams: Promise<{ q?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props) {
  if (!getBlogEntries('ru').length) notFound();
  const indexMetadata = contentIndexMetadata('ru');
  const { query } = getLocalizedGuideListing('ru', (await searchParams).q);
  return query ? {
    ...indexMetadata, robots: { index: false, follow: true },
    alternates: { canonical: indexMetadata.alternates?.canonical },
  } : indexMetadata;
}

export default async function RussianBlogPage({ searchParams }: Props) {
  if (!getBlogEntries('ru').length) notFound();
  return <LocalizedBlogIndex locale="ru" {...getLocalizedGuideListing('ru', (await searchParams).q)} />;
}
