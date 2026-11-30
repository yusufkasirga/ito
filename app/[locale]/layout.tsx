import { notFound } from 'next/navigation';
import DocumentLayout, { documentMetadata, documentViewport } from '@/app/components/DocumentLayout';

const languages = { 'zh-cn': 'zh-CN', ko: 'ko', es: 'es' } as const;

export const metadata = documentMetadata;
export const viewport = documentViewport;
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(languages).map((locale) => ({ locale }));
}

export default async function LocalizedLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = languages[locale as keyof typeof languages];
  if (!lang) notFound();
  return <DocumentLayout lang={lang}>{children}</DocumentLayout>;
}
