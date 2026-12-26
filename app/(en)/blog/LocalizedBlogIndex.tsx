import Shell from '@/app/(en)/preview/Shell';
import Link from 'next/link';
import EditorialPhoto from '../components/EditorialPhoto';
import photoStyles from '../components/EditorialPhoto.module.css';
import { articleIllustration } from './articlePresentation';
import { blogPath, getBlogEntries, type BlogEntry, type BlogLocale } from './blogCatalog';
import BlogLanguageLinks from './BlogLanguageLinks';
import { blogCopy } from './contentPresentation';

const searchCopy: Record<BlogLocale, { label: string; button: string; empty: string; reset: string }> = {
  en: { label: 'Search guides', button: 'Search', empty: 'No guides match this search.', reset: 'See all guides' },
  de: { label: 'Reiseratgeber durchsuchen', button: 'Suchen', empty: 'Zu dieser Suche wurden keine Ratgeber gefunden.', reset: 'Alle Ratgeber ansehen' },
  'zh-CN': { label: '搜索旅行指南', button: '搜索', empty: '没有找到符合搜索条件的指南。', reset: '查看全部指南' },
  ko: { label: '여행 가이드 검색', button: '검색', empty: '검색 조건에 맞는 가이드가 없습니다.', reset: '가이드 모두 보기' },
  es: { label: 'Buscar guías', button: 'Buscar', empty: 'No se encontraron guías para esta búsqueda.', reset: 'Ver todas las guías' },
  ru: { label: 'Поиск по путеводителям', button: 'Найти', empty: 'По вашему запросу ничего не найдено.', reset: 'Показать все путеводители' },
};

// Languages whose guide index carries the site menu; the value is the URL code.
const MENU_LOCALES: Partial<Record<BlogLocale, string>> = { ru: 'ru', es: 'es', 'zh-CN': 'zh-cn', ko: 'ko' };

export default function LocalizedBlogIndex({
  locale,
  entries = getBlogEntries(locale),
  query = '',
}: {
  locale: BlogLocale;
  entries?: BlogEntry[];
  query?: string;
}) {
  const copy = blogCopy[locale];
  const search = searchCopy[locale];
  const indexPath = blogPath(locale);
  const menuLocale = MENU_LOCALES[locale];
  return <Shell live locale={menuLocale ?? locale}>
    <div className="localized-blog" lang={locale}>
      <style>{`
        .localized-blog { background: #071726; min-height: 100vh; color: #fffaf1; font-family: var(--font-inter), system-ui, sans-serif; padding: 150px 24px 96px; }
        .localized-blog-wrap { max-width: 1120px; margin: 0 auto; }
        .localized-blog-intro { display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; gap: 26px 46px; }
        .localized-blog h1 { font-family: var(--display); font-weight: 600; letter-spacing: -.05em; line-height: .96; font-size: clamp(42px,6.4vw,96px); margin: 30px 0 18px; }
        .localized-blog h2, .localized-blog h3 { font-family: var(--display); letter-spacing: -.02em; }
        .localized-blog-lede { color: #cad1d5; line-height: 1.8; }
        .localized-blog-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%,300px),1fr)); gap: 24px; margin-top: 40px; }
        .localized-blog-card { display: block; border: 1px solid #34414d; border-radius: 16px; overflow: hidden; text-decoration: none; color: inherit; background: #0d2136; }
        .localized-blog-card:hover { border-color: #c9a96a; }
        .localized-blog-shot { position: relative; aspect-ratio: 16/10; overflow: hidden; }
        .localized-blog-card-body { padding: 24px; }
        .localized-blog-card-body span { color: #e6c78b; font-size: 13px; }
        .localized-blog h2 { font-family: var(--font-playfair), serif; font-size: 23px; line-height: 1.35; }
        .localized-blog-card-body p { color: #cad1d5; line-height: 1.8; }
        .localized-blog-search { max-width: 620px; margin-top: 28px; scroll-margin-top: 100px; }
        .localized-blog-search label { display: block; margin-bottom: 8px; font-weight: 600; }
        .localized-blog-search-fields { display: flex; gap: 8px; }
        .localized-blog-search :is(input, button) { font: inherit; min-height: 46px; border-radius: 7px; }
        .localized-blog-search input { flex: 1; min-width: 0; padding: 8px 12px; border: 1px solid #91a0a9; background: #10243a; color: inherit; }
        .localized-blog-search button { padding: 8px 18px; border: 0; background: #8fe3d4; color: #10243a; font-weight: 650; cursor: pointer; }
        .localized-blog :is(a, button, input):focus-visible { outline: 2px solid #8fe3d4; outline-offset: 3px; }
        .localized-blog-empty { margin-top: 32px; line-height: 1.75; }
        .localized-blog-empty a { color: #8fe3d4; }
        @media (max-width: 760px) { .localized-blog-intro { grid-template-columns: 1fr; } }
      `}</style>
      <div className="localized-blog-wrap">
        {!menuLocale && <Link href={indexPath} style={{ color: '#e6c78b', textDecoration: 'none', fontWeight: 800, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Itinerary of Türkiye</Link>}
        <div className="localized-blog-intro">
          <div>
            <h1>{copy.journal}</h1>
            <p className="localized-blog-lede">{copy.intro}</p>
            <BlogLanguageLinks locale={locale} />
          </div>
          <EditorialPhoto src="/images/home/uchisar-guide.webp" alt="" caption="Uçhisar"
            sizes="(max-width: 760px) calc(100vw - 48px), 44vw" priority />
        </div>
        <form action={`${indexPath}#guide-search`} method="get" role="search" className="localized-blog-search" id="guide-search">
          <label htmlFor="localized-guide-query">{search.label}</label>
          <div className="localized-blog-search-fields">
            <input id="localized-guide-query" name="q" type="search" maxLength={160} defaultValue={query} />
            <button type="submit">{search.button}</button>
          </div>
        </form>
        {entries.length > 0 ? <div className="localized-blog-grid">
          {entries.map((entry) => {
            const visual = articleIllustration({ ...entry, heroPrimary: entry.primaryImage, heroFallback: entry.cover });
            return (
              <Link className="localized-blog-card" key={entry.slug} href={blogPath(locale, entry.slug)}>
                <div className="localized-blog-shot">
                  <EditorialPhoto className={photoStyles.cover} src={visual.src} alt="" position={visual.position}
                    sizes="(max-width: 650px) calc(100vw - 48px), (max-width: 1000px) 50vw, 360px" />
                </div>
                <div className="localized-blog-card-body"><span>{entry.category}</span><h2>{entry.title}</h2><p>{entry.excerpt}</p><span>{entry.readTime} · {copy.read} →</span></div>
              </Link>
            );
          })}
        </div> : <div className="localized-blog-empty">
          <p>{search.empty}</p>
          <Link href={`${indexPath}#guide-search`}>{search.reset}</Link>
        </div>}
      </div>
    </div>
  </Shell>;
}
