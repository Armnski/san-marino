import type { Metadata } from 'next';
import { PrivacyView } from '@/views/PrivacyView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('privacy', 'de');

export default function Page() {
  return <PrivacyView locale="de" />;
}
