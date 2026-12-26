import { notFound } from 'next/navigation';
import { getBlogEntries } from '@/app/(en)/blog/blogCatalog';
import { getPublishedTranslation } from '@/app/(en)/blog/publishedTranslations';
import TranslatedBlogArticle, { translationMetadata } from '@/app/(en)/blog/TranslatedBlogArticle';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogEntries('ru').map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const article = getPublishedTranslation('ru', (await params).slug);
  if (!article) notFound();
  return translationMetadata(article);
}

export default async function RussianBlogPostPage({ params }: Props) {
  const article = getPublishedTranslation('ru', (await params).slug);
  if (!article) notFound();
  return <TranslatedBlogArticle article={article} />;
}
