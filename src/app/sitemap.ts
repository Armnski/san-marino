import type { MetadataRoute } from 'next';
import { site } from '@/config/site';
import { routes, type RouteKey } from '@/i18n/routes';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const keys = Object.keys(routes) as RouteKey[];
  return keys.flatMap((key) =>
    (['de', 'en'] as const).map((locale) => ({
      url: `${site.domain}${routes[key][locale]}`,
      alternates: {
        languages: {
          de: `${site.domain}${routes[key].de}`,
          en: `${site.domain}${routes[key].en}`,
        },
      },
    })),
  );
}
