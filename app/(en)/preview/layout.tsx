import type { Metadata } from 'next';

// A design proposal for review. It is not linked from the site or the sitemap.
export const metadata: Metadata = {
  title: 'ITO preview',
  robots: { index: false, follow: false },
};

export default function PreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
