import Link from 'next/link';
import { blogLocales, getBlogLanguages, type BlogLocale } from './blogCatalog';
import { blogCopy, languageNames } from './contentPresentation';

export default function BlogLanguageLinks({ locale, slug = '' }: { locale: BlogLocale; slug?: string }) {
  const languages = getBlogLanguages(slug);
  return (
    <nav aria-label={blogCopy[locale].language} style={{ display: 'flex', flexWrap: 'wrap', gap: '2px 6px', margin: '22px 0 22px -6px', fontSize: 14 }}>
      {blogLocales.filter((language) => languages[language]).map((language) => (
        <Link key={language} href={new URL(languages[language]).pathname} hrefLang={language} lang={language} aria-current={language === locale ? 'page' : undefined} style={{ color: 'inherit', fontWeight: language === locale ? 800 : 500, textUnderlineOffset: 4, display: 'inline-flex', alignItems: 'center', minHeight: 44, padding: '0 6px' }}>
          {languageNames[language]}
        </Link>
      ))}
    </nav>
  );
}
