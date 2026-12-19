import type { Metadata } from 'next';
import { OrderView } from '@/views/OrderView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('order', 'de');

export default function Page() {
  return <OrderView locale="de" />;
}
