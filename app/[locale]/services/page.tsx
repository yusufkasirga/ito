import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServicesView from '@/app/(en)/components/page/ServicesView';
import { SITE_URL } from '@/lib/config';
import { coreLocales, getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from '@/lib/seo/identity';
import { getStaticPageAlternates } from '@/lib/site-seo';

// Services page of a language whose text lives in lib/i18n/messages/<code>.ts
// (`services`). German and Russian keep their own page files.
type Props = { params: Promise<{ locale: string }> };

const textOf = (code: string) => coreLocales().some((language) => language.code === code) ? getMessages(code)?.services : undefined;
const emphasised = ([plain, strong]: [string, string]) => <>{plain}{plain && ' '}<em>{strong}</em></>;

export function generateStaticParams() {
  return coreLocales().filter((language) => textOf(language.code)).map((language) => ({ locale: language.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const text = textOf(locale);
  if (!text) return {};
  const { title, description } = text.meta;
  return {
    title,
    description,
    alternates: getStaticPageAlternates(`/${locale}/services`),
    openGraph: { title, description, url: `${SITE_URL}/${locale}/services`, siteName: SITE_NAME, type: 'website', locale: getLocale(locale)?.og, images: [DEFAULT_SHARE_IMAGE] },
  };
}

export default async function LocaleServices({ params }: Props) {
  const { locale } = await params;
  const text = textOf(locale);
  if (!text) notFound();
  return <ServicesView locale={locale} copy={{ ...text, title: emphasised(text.title), cta: { ...text.cta, title: emphasised(text.cta.title) } }} />;
}
