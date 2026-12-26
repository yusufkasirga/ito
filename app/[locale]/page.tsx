import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LocalizedHome from '@/app/(en)/components/LocalizedHome';
import { SITE_URL } from '@/lib/config';
import { coreLocales, getLocale } from '@/lib/i18n/locales.mjs';
import { getMessages } from '@/lib/i18n/messages';
import { DEFAULT_SHARE_IMAGE } from '@/lib/seo/identity';
import { getStaticPageAlternates } from '@/lib/site-seo';

// Home page of a language whose text lives in lib/i18n/messages/<code>.ts.
// English, German and Russian have their own page files; every language opened
// after them (Arabic first) is served from here, so opening one needs no new
// route: mark it `core` in lib/i18n/locales.mjs and add its text.
type Props = { params: Promise<{ locale: string }> };

function homeOf(code: string) {
  const language = coreLocales().find((entry) => entry.code === code);
  const home = language && getMessages(language.code)?.home;
  return home?.meta ? { language, home, meta: home.meta } : undefined;
}

export function generateStaticParams() {
  return coreLocales().filter((language) => homeOf(language.code)).map((language) => ({ locale: language.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = homeOf(locale);
  if (!page) return {};
  const { title, description } = page.meta;
  return {
    title,
    description,
    alternates: getStaticPageAlternates(`/${locale}`),
    openGraph: { title, description, url: `${SITE_URL}/${locale}`, type: 'website', locale: getLocale(locale)?.og, images: [DEFAULT_SHARE_IMAGE] },
  };
}

export default async function LocaleHome({ params }: Props) {
  const { locale } = await params;
  if (!homeOf(locale)) notFound();
  return <LocalizedHome locale={locale} />;
}
