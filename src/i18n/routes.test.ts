import { describe, expect, it } from 'vitest';
import { alternatePath, href, routeKeyForPath } from './routes';

describe('routes', () => {
  it('maps DE to EN paths with and without trailing slash', () => {
    expect(alternatePath('/speisekarte/', 'en')).toBe('/en/menu/');
    expect(alternatePath('/speisekarte', 'en')).toBe('/en/menu/');
  });
  it('maps EN to DE', () => {
    expect(alternatePath('/en/order/', 'de')).toBe('/bestellen/');
  });
  it('falls back to home of target locale for unknown paths', () => {
    expect(alternatePath('/gibtsnicht/', 'en')).toBe('/en/');
    expect(alternatePath('/en/gibtsnicht', 'de')).toBe('/');
  });
  it('resolves route keys', () => {
    expect(routeKeyForPath('/en')).toBe('home');
    expect(routeKeyForPath('/')).toBe('home');
    expect(routeKeyForPath('/nix/')).toBeNull();
  });
  it('href', () => {
    expect(href('legal', 'en')).toBe('/en/legal-notice/');
  });
});
