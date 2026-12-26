import RootDocument, { rootViewport } from '@/app/_root/RootDocument';
import { rootMetadata } from '@/lib/seo/root-metadata';

export const viewport = rootViewport;
export const metadata = rootMetadata;

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
