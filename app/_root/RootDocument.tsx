import type { Viewport } from "next";
import { Playfair_Display, Inter, Noto_Naskh_Arabic, Noto_Sans_Arabic } from "next/font/google";
import SiteAnalytics from "@/app/(en)/components/SiteAnalytics";
import WhatsAppTracker from "@/app/(en)/components/WhatsAppTracker";
import { getMessages } from "@/lib/i18n/messages";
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

// Arabic script (Arabic, Persian). Never preloaded and split by unicode-range,
// so a page without Arabic letters downloads nothing.
const arabicSans = Noto_Sans_Arabic({ subsets: ["arabic"], display: "swap", preload: false });
const arabicSerif = Noto_Naskh_Arabic({ subsets: ["arabic"], display: "swap", preload: false });
// Only the face itself: the metric-adjusted fallback that next/font lists after
// it is a local Arial or Times that also answers for Latin letters and would
// push Inter and Playfair aside.
const face = (font: { style: { fontFamily: string } }) => font.style.fontFamily.split(",")[0];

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
  // English is built into the enquiry block; a language with core pages brings its own text.
  const messages = language.code === "en" ? undefined : getMessages(language.code);
  const enquiry = messages ? { enquiry: messages.enquiry, leadForm: messages.leadForm } : undefined;
  // In a right-to-left document the Arabic faces lead the two font variables;
  // they only hold Arabic letters, so Latin text still falls to Inter and Playfair.
  const arabicScript = language.dir === "rtl";
  const arabicFonts = {
    "--font-inter": `${face(arabicSans)}, ${inter.style.fontFamily}`,
    "--font-playfair": `${face(arabicSerif)}, ${playfair.style.fontFamily}`,
  } as React.CSSProperties;
  // Önizleme ve yerel ortamlar GA verisini kirletmesin; GTM yalnız canlıda yüklenir.
  const loadGtm = !isSearchPreview() && Boolean(GTM_ID);
  return (
    <html lang={language.tag} dir={language.dir} className={`${playfair.variable} ${inter.variable}`} style={arabicScript ? arabicFonts : undefined}>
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
        {children}<PageEnquiry locale={enquiry ? language.code : "en"} messages={enquiry} /><SiteAnalytics /><WhatsAppTracker /></body>
    </html>
  );
}
