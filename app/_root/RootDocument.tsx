import type { Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SiteAnalytics from "@/app/(en)/components/SiteAnalytics";
import WhatsAppTracker from "@/app/(en)/components/WhatsAppTracker";
import PageEnquiry from "@/app/(en)/components/PageEnquiry";
import { isSearchPreview } from "@/lib/site-seo";
import { GTM_ID, gtmBootstrap } from "@/lib/gtm";
import JsonLd from "@/app/(en)/components/JsonLd";
import { getLocale } from "@/lib/i18n/locales.mjs";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";
import "@/app/globals.css";

// Fontlar derleme sırasında indirilip sitemizden sunulur (Google'a istek yok,
// render-blocking @import yok). Sayfa CSS'leri var(--font-playfair) / var(--font-inter) kullanır.
// Yalnız "latin" önceden yüklenir; Türkçe (latin-ext) ve Kiril dosyaları
// unicode-range ile, sayfada o karakterler geçince otomatik iner.
const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// The one HTML document of the site. Each language has its own root layout
// (app/(en), app/(de), app/(ru), app/[locale]) that renders this with its
// language code, so <html lang> and the text direction are right in the HTML
// that crawlers read, without waiting for scripts.
export default function RootDocument({ locale, children }: { locale: string; children: React.ReactNode }) {
  const language = getLocale(locale) ?? getLocale("en")!;
  // Önizleme ve yerel ortamlar GA verisini kirletmesin; GTM yalnız canlıda yüklenir.
  const loadGtm = !isSearchPreview() && Boolean(GTM_ID);
  return (
    <html lang={language.tag} dir={language.dir} className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Child routes may override Metadata. Keep a preview-wide noindex rule
            independently of their production indexing preferences. */}
        {isSearchPreview() && <meta name="robots" content="noindex, follow" />}
        {loadGtm && <script dangerouslySetInnerHTML={{ __html: gtmBootstrap(GTM_ID) }} />}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
      </head>
      <body style={{margin:0, padding:0}}>
        {loadGtm && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        )}
        {children}<PageEnquiry /><SiteAnalytics /><WhatsAppTracker /></body>
    </html>
  );
}
