import type { Metadata } from 'next';
import { HomeView } from '@/views/HomeView';
import { RestaurantJsonLd } from '@/components/RestaurantJsonLd';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('home', 'de');

export default function Page() {
  return (
    <>
      <RestaurantJsonLd locale="de" />
      <HomeView locale="de" />
    </>
  );
}
