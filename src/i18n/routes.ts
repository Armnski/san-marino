import type { Locale } from './locale';

export const routes = {
  home: { de: '/', en: '/en/' },
  menu: { de: '/speisekarte/', en: '/en/menu/' },
  order: { de: '/bestellen/', en: '/en/order/' },
  reserve: { de: '/reservieren/', en: '/en/reserve/' },
  celebrations: { de: '/feiern/', en: '/en/celebrations/' },
  contact: { de: '/kontakt/', en: '/en/contact/' },
  legal: { de: '/impressum/', en: '/en/legal-notice/' },
  privacy: { de: '/datenschutz/', en: '/en/privacy/' },
} as const;

export type RouteKey = keyof typeof routes;

export function href(key: RouteKey, locale: Locale): string {
  return routes[key][locale];
}

function normalize(pathname: string): string {
  const path = pathname.split(/[?#]/)[0] || '/';
  return path.endsWith('/') ? path : `${path}/`;
}

export function routeKeyForPath(pathname: string): RouteKey | null {
  const path = normalize(pathname);
  for (const key of Object.keys(routes) as RouteKey[]) {
    const entry = routes[key];
    if (entry.de === path || entry.en === path) return key;
  }
  return null;
}

export function alternatePath(pathname: string, target: Locale): string {
  const key = routeKeyForPath(pathname);
  return key ? routes[key][target] : routes.home[target];
}
