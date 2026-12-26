import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SiteAnalytics from "./components/SiteAnalytics";
import WhatsAppTracker from "./components/WhatsAppTracker";
import PageEnquiry from "./components/PageEnquiry";
import { SITE_URL } from "@/lib/config";
import { isSearchPreview } from "@/lib/site-seo";
import { GTM_ID, gtmBootstrap } from "@/lib/gtm";
import JsonLd from "./components/JsonLd";
import { DEFAULT_SHARE_IMAGE, SITE_NAME } from "@/lib/seo/identity";
import { organizationSchema, websiteSchema } from "@/lib/seo/schema";
import "./globals.css";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "TnMT4ipicMyjRooHW9Oub_W1Dp7BxLIz5tn_5Bqk_-A" },
  title: "Itinerary of Türkiye — Travel Guides & Private Trip Planning",
  description: "Independent private trip planning and practical guides to Türkiye, including travel information for visitors considering medical care.",
  openGraph: {
    title: "Itinerary of Türkiye",
    description: "Travel guides and independent planning for visits to Türkiye.",
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [DEFAULT_SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Itinerary of Türkiye",
    description: "Travel guides and independent planning for visits to Türkiye.",
    images: [DEFAULT_SHARE_IMAGE.url],
  },
  robots: { index: !isSearchPreview(), follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Önizleme ve yerel ortamlar GA verisini kirletmesin; GTM yalnız canlıda yüklenir.
  const loadGtm = !isSearchPreview() && Boolean(GTM_ID);
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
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
