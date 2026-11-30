import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import EditorialPhoto from '@/app/components/EditorialPhoto';
import photoStyles from '@/app/components/EditorialPhoto.module.css';
import { SITE_URL } from '@/lib/config';
import { getStaticPageAlternates } from '@/lib/site-seo';

const title = 'Другие темы поездок — Itinerary of Türkiye';
const description = 'Практическая информация о деловых поездках и длительном пребывании в Турции.';

export const metadata: Metadata = {
  title,
  description,
  alternates: getStaticPageAlternates('/ru/future-services'),
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/ru/future-services`,
    siteName: 'Itinerary of Türkiye',
    locale: 'ru_RU',
    alternateLocale: ['en_US', 'de_DE'],
    type: 'website',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/ru` },
    { '@type': 'ListItem', position: 2, name: 'Другие темы поездок', item: `${SITE_URL}/ru/future-services` },
  ],
};

export default function FutureServicesPage() {
  return (
    <main lang="ru" style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", background: '#fffaf1', minHeight: '100vh' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --ink: #071726; --navy: #081f35; --navy-2: #0c3555;
          --gold: #c9a96a; --ivory: #fffaf1;
          --muted: #647889; --line: rgba(8,31,53,.14);
          --shadow-md: 0 8px 24px rgba(7,23,38,.12);
        }
        .nav { position: sticky; top: 0; z-index: 50; background: rgba(255,250,241,.95); border-bottom: 1px solid var(--line); backdrop-filter: blur(20px); }
        .nav-inner { max-width: 1240px; margin: 0 auto; height: 92px; display: flex; align-items: center; justify-content: space-between; padding: 0 32px; }
        .brand { text-decoration: none; display: flex; align-items: center; }
        .brand img { height: 84px; width: 84px; object-fit: contain; background: #fffdf7; border-radius: 50%; padding: 6px; box-shadow: 0 2px 12px rgba(0,0,0,.22); }
        .nav-links { display: flex; align-items: center; gap: 28px; }
        .nav-links a { color: var(--ink); text-decoration: none; font-size: 14px; font-weight: 600; transition: color 0.2s; }
        .nav-links a:hover { color: var(--gold); }

        .page { max-width: 760px; margin: 0 auto; padding: 72px 32px 96px; }
        h1 { font-family: var(--font-playfair), serif; font-size: clamp(32px, 5vw, 54px); color: var(--navy); line-height: 1.05; margin-bottom: 18px; }
        .lede { color: var(--muted); font-size: 16px; line-height: 1.8; }
        .lede a { color: var(--gold); font-weight: 700; text-decoration: none; }
        .lede a:hover { text-decoration: underline; }

        .svc { padding: 32px 0; border-top: 1px solid var(--line); }
        .svc h2 { font-family: var(--font-playfair), serif; font-size: 26px; color: var(--navy); margin-bottom: 14px; }
        .svc p { color: #3a4654; font-size: 15.5px; line-height: 1.85; margin-bottom: 14px; }

        .cta { margin-top: 56px; padding: 32px; border: 1px solid var(--line); border-radius: 20px; background: #fff; }
        .cta h3 { font-family: var(--font-playfair), serif; font-size: 20px; color: var(--navy); margin-bottom: 10px; }
        .cta p { color: var(--muted); font-size: 14px; line-height: 1.7; margin-bottom: 18px; }
        .btn-primary { min-height: 46px; padding: 0 24px; border-radius: 999px; background: linear-gradient(135deg, #0f6ea8, var(--navy-2)); color: #fff; font-size: 13px; font-weight: 800; border: none; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; box-shadow: var(--shadow-md); }

        .footer { background: var(--ink); color: rgba(255,250,241,.6); padding: 40px 0; text-align: center; font-size: 13px; }
        .footer a { color: rgba(255,250,241,.6); }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
        }
        @media (max-width: 700px) {
          .nav-inner { height: auto; flex-wrap: wrap; padding: 10px 16px; gap: 6px; justify-content: center; }
          .brand img { height: 62px; width: 62px; padding: 5px; }
          .nav-links { flex-wrap: wrap; justify-content: center; gap: 12px 16px; }
          .nav-links a { font-size: 13px; }
          .page { padding: 48px 20px 72px; }
        }
      `}</style>

      <header className="nav">
        <div className="nav-inner">
          <Link className="brand" href="/ru"><Image src="/logo.png" alt="Itinerary of Türkiye" width={96} height={96} /></Link>
          <nav className="nav-links" aria-label="Primary">
            <Link href="/ru/about">О нас</Link>
            <Link href="/ru/services">Услуги</Link>
            <Link href="/testimonials">Отзывы</Link>
            <Link href="/ru#contact">Контакты</Link>
                      <Link href="/future-services" style={{fontWeight:800, opacity:.85}} aria-label="English version">EN</Link>
                      <Link href="/de/future-services" style={{fontWeight:800, opacity:.85}} aria-label="Deutsche Version">DE</Link>
          </nav>
        </div>
      </header>

      <div className="page">
        <h1>Другие темы для поездки в Турцию</h1>
        <p className="lede">Читайте о подготовке к деловой поездке или длительному пребыванию. Если вам нужна помощь с маршрутом отпуска, узнайте больше о <Link href="/ru#tourism">планировании частной поездки</Link>.</p>
        <EditorialPhoto
          src="/images/dest/ankara.jpg"
          alt="Панорама Анкары"
          sizes="(max-width: 700px) calc(100vw - 40px), (max-width: 760px) calc(100vw - 64px), 696px"
          className={photoStyles.band}
        />

        <section className="svc" id="business" aria-labelledby="business-h">
          <h2 id="business-h">Деловые поездки</h2>
          <p>Между встречами важно учесть время на дорогу и выбрать удобное место для проживания. Начните с практических материалов о поездках.</p>
          <Link href="/blog?topic=business" hrefLang="en">Читать статьи (на английском)</Link>
        </section>

        <section className="svc" id="investment" aria-labelledby="investment-h">
          <h2 id="investment-h">Длительное пребывание</h2>
          <p>Найдите статьи о районах, повседневной жизни и вопросах, которые стоит уточнить до поездки.</p>
          <Link href="/blog?topic=business" hrefLang="en">Читать статьи (на английском)</Link>
        </section>

        <div className="cta">
          <h3>Планируете частную поездку?</h3>
          <p>Расскажите, какой маршрут вы рассматриваете и какая помощь с планированием вам нужна.</p>
          <Link className="btn-primary" href="/ru#contact">Обсудить частную поездку</Link>
        </div>
      </div>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Itinerary of Türkiye. All rights reserved. · <Link href="/privacy" hrefLang="en" style={{color:'inherit'}}>Конфиденциальность (на английском)</Link> · <Link href="/terms" hrefLang="en" style={{color:'inherit'}}>Условия (на английском)</Link> · <Link href="/blog" style={{color:'inherit'}}>Статьи</Link> · <Link href="/ru">Главная</Link></p>
      </footer>
    </main>
  );
}
