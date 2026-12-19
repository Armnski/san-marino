import type { Metadata } from 'next';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { href, type RouteKey } from '@/i18n/routes';
import type { WeekdayKey } from '@/lib/opening-hours';

const BRAND = 'San Marino Bonn';

export function absoluteUrl(path: string): string {
  return `${site.domain}${path}`;
}

export function pageMetadata(key: RouteKey, locale: Locale): Metadata {
  const entry = getDictionary(locale).seo[key];
  const title = key === 'home' ? entry.title : `${entry.title} | ${BRAND}`;
  const canonical = absoluteUrl(href(key, locale));
  return {
    metadataBase: new URL(site.domain),
    title: { absolute: title },
    description: entry.description,
    alternates: {
      canonical,
      languages: {
        de: absoluteUrl(href(key, 'de')),
        en: absoluteUrl(href(key, 'en')),
        'x-default': absoluteUrl(href(key, 'de')),
      },
    },
    openGraph: {
      type: 'website',
      siteName: BRAND,
      title,
      description: entry.description,
      url: canonical,
      locale: locale === 'de' ? 'de_DE' : 'en_GB',
      images: [{ url: absoluteUrl('/photos/og-image.jpg') }],
    },
    twitter: { card: 'summary_large_image', title, description: entry.description },
    icons: { icon: '/icon.svg' },
  };
}

const SCHEMA_DAY: Record<WeekdayKey, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
};

export function restaurantJsonLd(locale: Locale) {
  const weekly = site.hours.weekly;
  const days = Object.keys(SCHEMA_DAY) as WeekdayKey[];
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: BRAND,
    url: absoluteUrl(href('home', locale)),
    image: absoluteUrl('/photos/og-image.jpg'),
    telephone: site.phone.href.replace(/^tel:/, ''),
    '@id': `${site.domain}/#restaurant`,
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      postalCode: site.address.zip,
      addressLocality: site.address.city,
      addressCountry: 'DE',
    },
    openingHoursSpecification: days.flatMap((d) =>
      weekly[d].map((w) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: SCHEMA_DAY[d],
        opens: w.open,
        closes: w.close,
      })),
    ),
    servesCuisine: site.features.italian ? ['Indian', 'Italian'] : ['Indian'],
    hasMenu: absoluteUrl(href('menu', locale)),
    priceRange: site.priceRange,
    acceptsReservations: true,
  };
}
