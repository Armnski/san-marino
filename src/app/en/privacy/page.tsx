import type { Metadata } from 'next';
import { PrivacyView } from '@/views/PrivacyView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('privacy', 'en');

export default function Page() {
  return <PrivacyView locale="en" />;
}
