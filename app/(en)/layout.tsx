import DocumentLayout, { documentMetadata, documentViewport } from '@/app/components/DocumentLayout';

export const metadata = documentMetadata;
export const viewport = documentViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <DocumentLayout lang="en">{children}</DocumentLayout>;
}
