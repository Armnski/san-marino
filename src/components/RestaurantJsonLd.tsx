import type { Locale } from '@/i18n/locale';
import { restaurantJsonLd } from '@/lib/seo';

export function RestaurantJsonLd({ locale }: { locale: Locale }) {
  const json = JSON.stringify(restaurantJsonLd(locale)).replace(/</g, '\\u003c');
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
