import ListView, { listMetadata } from '@/app/(en)/components/page/ListView';

export const metadata = listMetadata('de');

export default function Page() {
  return <ListView locale="de" />;
}
