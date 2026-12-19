import type { Metadata } from 'next';
import { CelebrationsView } from '@/views/CelebrationsView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('celebrations', 'en');

export default function Page() {
  return <CelebrationsView locale="en" />;
}
