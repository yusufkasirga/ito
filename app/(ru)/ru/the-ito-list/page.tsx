import ListView, { listMetadata } from '@/app/(en)/components/page/ListView';

export const metadata = listMetadata('ru');

export default function Page() {
  return <ListView locale="ru" />;
}
