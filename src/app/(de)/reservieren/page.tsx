import type { Metadata } from 'next';
import { ReserveView } from '@/views/ReserveView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('reserve', 'de');

export default function Page() {
  return <ReserveView locale="de" />;
}
