import type { Metadata } from 'next';
import { LegalView } from '@/views/LegalView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('legal', 'en');

export default function Page() {
  return <LegalView locale="en" />;
}
