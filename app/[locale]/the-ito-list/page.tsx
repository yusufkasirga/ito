import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ListView, { listMetadata, listText } from '@/app/(en)/components/page/ListView';
import { coreLocales } from '@/lib/i18n/locales.mjs';

// The ITO List in a language whose text lives in lib/i18n/messages/<code>.ts (`itoList`).
type Props = { params: Promise<{ locale: string }> };

const hasPage = (code: string) => coreLocales().some((language) => language.code === code) && Boolean(listText(code));

export function generateStaticParams() {
  return coreLocales().filter((language) => hasPage(language.code)).map((language) => ({ locale: language.code }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return hasPage(locale) ? listMetadata(locale) : {};
}

export default async function LocaleList({ params }: Props) {
  const { locale } = await params;
  if (!hasPage(locale)) notFound();
  return <ListView locale={locale} />;
}
