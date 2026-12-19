import type { Metadata } from 'next';
import { OrderView } from '@/views/OrderView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('order', 'en');

export default function Page() {
  return <OrderView locale="en" />;
}
