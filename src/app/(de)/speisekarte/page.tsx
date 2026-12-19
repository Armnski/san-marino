import type { Metadata } from 'next';
import { MenuView } from '@/views/MenuView';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('menu', 'de');

export default function Page() {
  return <MenuView locale="de" />;
}
