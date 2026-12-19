import type { Metadata } from 'next';
import { ReserveView } from '@/views/ReserveView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('reserve', 'en');

export default function Page() {
  return <ReserveView locale="en" />;
}
