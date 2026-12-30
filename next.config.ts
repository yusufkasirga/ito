import type { NextConfig } from "next";
import { getBlogAliasRedirects } from "./lib/blog-aliases.mjs";
import { getGuideMergeRedirects } from "./lib/guide-merges.mjs";

const nextConfig: NextConfig = {
  // Do not advertise the framework in response headers.
  poweredByHeader: false,
  // One branded 404 for every unmatched address (app/global-not-found.tsx).
  experimental: { globalNotFound: true },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }, { source: '/admin/:path*', headers: [
      { key: 'Cache-Control', value: 'private, no-store, max-age=0' },
      { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'same-origin' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
    ] }];
  },
  async redirects() {
    return [
      ...getBlogAliasRedirects(),
      ...getGuideMergeRedirects(),
      { source: "/blogs/:path*", destination: "/blog/:path*", permanent: true },
      // The design preview became the home page; its sample pages are gone.
      { source: "/preview", destination: "/", permanent: false },
      { source: "/preview/destinations/:slug", destination: "/destinations/:slug", permanent: false },
      { source: "/preview/:path*", destination: "/", permanent: false },
      // The destination index lives at /all-turkiye-destinations; the bare folder address had no page.
      { source: "/destinations", destination: "/all-turkiye-destinations", permanent: true },
      // The breadcrumb reads "All Türkiye Destinations / <page>", so people write the page under that address.
      { source: "/all-turkiye-destinations/:slug", destination: "/destinations/:slug", permanent: true },
      { source: "/de/blogs/:path*", destination: "/de/blog/:path*", permanent: true },
      // Rusça hukuk sayfası yok; Google'ın bildiği eski adresler İngilizce sürüme gider.
      { source: "/ru/privacy", destination: "/privacy", permanent: true },
      { source: "/ru/terms", destination: "/terms", permanent: true },
    ];
  },
  images: {
    // Tarayıcı destekliyorsa AVIF, değilse WebP; orijinal JPEG'ler yalnız kaynak.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
  },
};

export default nextConfig;
