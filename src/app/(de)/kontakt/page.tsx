import type { Metadata } from 'next';
import { ContactView } from '@/views/ContactView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('contact', 'de');

export default function Page() {
  return <ContactView locale="de" />;
}
