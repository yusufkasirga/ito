import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import SiteAnalytics from "@/app/components/SiteAnalytics";
import WhatsAppTracker from "@/app/components/WhatsAppTracker";
import { SITE_URL } from "@/lib/config";
import { isSearchPreview } from "@/lib/site-seo";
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

export const documentViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const documentMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: { google: "TnMT4ipicMyjRooHW9Oub_W1Dp7BxLIz5tn_5Bqk_-A" },
  title: "Itinerary of Türkiye — Travel Guides & Private Trip Planning",
  description: "Independent private trip planning and practical guides to Türkiye, including travel information for visitors considering medical care.",
  openGraph: {
    title: "Itinerary of Türkiye",
    description: "Travel guides and independent planning for visits to Türkiye.",
    siteName: "Itinerary of Türkiye",
    locale: "en_US",
    type: "website",
    images: [{ url: "/images/hero-poster-1920x1080.jpg", width: 1920, height: 1080, alt: "The historic peninsula and coastline of Istanbul" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Itinerary of Türkiye",
    description: "Travel guides and independent planning for visits to Türkiye.",
    images: ["/images/hero-poster-1920x1080.jpg"],
  },
  robots: { index: !isSearchPreview(), follow: true },
};

export default function DocumentLayout({ children, lang }: { children: React.ReactNode; lang: 'en' | 'de' | 'ru' | 'zh-CN' | 'ko' | 'es' }) {
  return (
    <html lang={lang} className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Child routes may override Metadata. Keep a preview-wide noindex rule
            independently of their production indexing preferences. */}
        {isSearchPreview() && <meta name="robots" content="noindex, follow" />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://itineraryofturkiye.com/#organization",
              "name": "Itinerary of Türkiye",
              "alternateName": "ITO",
              "description": "Independent, client-paid private trip planning and travel guides to Türkiye. Our health travel guides provide general information.",
              "url": "https://itineraryofturkiye.com",
              "logo": "https://itineraryofturkiye.com/logo.png",
              "image": "https://itineraryofturkiye.com/images/hero-poster-1920x1080.jpg",
              ...(/^\+[1-9]\d{6,14}$/.test(process.env.NEXT_PUBLIC_WHATSAPP_E164_NUMBER ?? "")
                ? { telephone: process.env.NEXT_PUBLIC_WHATSAPP_E164_NUMBER } : {}),
              "email": "itineraryofturkiye@gmail.com",
              "address": { "@type": "PostalAddress", "addressCountry": "TR" },
              "areaServed": { "@type": "Country", "name": "Türkiye" },
              "sameAs": ["https://www.instagram.com/itineraryofturkiye"]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://itineraryofturkiye.com/#website",
              "url": "https://itineraryofturkiye.com",
              "name": "Itinerary of Türkiye",
              "description": "Travel guides and independent private trip planning in Türkiye.",
              "inLanguage": ["en", "de", "ru", "zh-CN", "ko", "es"],
              "publisher": { "@id": "https://itineraryofturkiye.com/#organization" }
            })
          }}
        />
      </head>
      <body style={{margin:0, padding:0}}>{children}<SiteAnalytics /><WhatsAppTracker /></body>
    </html>
  );
}
