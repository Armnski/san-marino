import { describe, it, expect } from 'vitest';
import { pageMetadata, restaurantJsonLd } from './seo';
import { routes, type RouteKey } from '@/i18n/routes';

describe('restaurantJsonLd', () => {
  const ld = restaurantJsonLd('de');
  it('has 14 opening windows', () => {
    expect(ld.openingHoursSpecification).toHaveLength(14);
    expect(ld.openingHoursSpecification[0]).toMatchObject({ opens: '11:30', closes: '14:30' });
    expect(ld.openingHoursSpecification[1]).toMatchObject({ opens: '17:00', closes: '22:30' });
  });
  it('serves Indian only while the Italian flag is off', () => {
    expect(ld.servesCuisine).toEqual(['Indian']);
  });
  it('shares one @id across locales and derives the phone from config', () => {
    expect(ld['@id']).toBe('https://sanmarino-bonn.de/#restaurant');
    expect(restaurantJsonLd('en')['@id']).toBe(ld['@id']);
    expect(ld.telephone).toBe('+49228441965');
  });
  it('links the menu in the locale', () => {
    expect(restaurantJsonLd('en').hasMenu).toBe('https://sanmarino-bonn.de/en/menu/');
  });
});

describe('pageMetadata', () => {
  it('builds canonical and alternates', () => {
    const m = pageMetadata('menu', 'en');
    expect(m.alternates?.canonical).toBe('https://sanmarino-bonn.de/en/menu/');
    expect(m.alternates?.languages).toEqual({
      de: 'https://sanmarino-bonn.de/speisekarte/',
      en: 'https://sanmarino-bonn.de/en/menu/',
      'x-default': 'https://sanmarino-bonn.de/speisekarte/',
    });
  });
  it('titles and descriptions are sane for all routes', () => {
    for (const key of Object.keys(routes) as RouteKey[]) {
      for (const l of ['de', 'en'] as const) {
        const m = pageMetadata(key, l);
        expect(m.description!.length).toBeLessThanOrEqual(160);
        const t = (m.title as { absolute: string }).absolute;
        expect(t.match(/San Marino Bonn/g)!.length).toBe(1);
      }
    }
  });
});
