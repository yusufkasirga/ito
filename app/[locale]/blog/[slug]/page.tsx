import { notFound } from 'next/navigation';
import { getBlogEntries, getBlogContentArticle, localeFromPath } from '@/app/(en)/blog/blogCatalog';
import ContentBlogArticle from '@/app/(en)/blog/ContentBlogArticle';
import { contentMetadata } from '@/app/(en)/blog/contentPresentation';
import { getPublishedTranslation } from '@/app/(en)/blog/publishedTranslations';
import TranslatedBlogArticle, { translationMetadata } from '@/app/(en)/blog/TranslatedBlogArticle';

type Props = { params: Promise<{ locale: string; slug: string }> };
const paths = ['zh-cn', 'ko', 'es'];

export function generateStaticParams() {
  return paths.flatMap((path) => getBlogEntries(localeFromPath(path)!).map(({ slug }) => ({ locale: path, slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale: path, slug } = await params;
  const locale = localeFromPath(path);
  if (!locale || !paths.includes(path)) notFound();
  const translation = getPublishedTranslation(locale, slug);
  if (translation) return translationMetadata(translation);
  const article = getBlogContentArticle(locale, slug);
  if (!article) notFound();
  return contentMetadata(article);
}

export default async function BlogPage({ params }: Props) {
  const { locale: path, slug } = await params;
  const locale = localeFromPath(path);
  if (!locale || !paths.includes(path)) notFound();
  const translation = getPublishedTranslation(locale, slug);
  if (translation) return <TranslatedBlogArticle article={translation} />;
  const article = getBlogContentArticle(locale, slug);
  if (!article) notFound();
  return <ContentBlogArticle article={article} />;
}
