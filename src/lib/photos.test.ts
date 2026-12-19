import { describe, it, expect } from 'vitest';
import { photos } from './photos';

describe('photos', () => {
  for (const [name, p] of Object.entries(photos)) {
    it(`${name}: srcSet uses "url Nw" form and contains src`, () => {
      for (const set of [p.srcSet.avif, p.srcSet.webp]) {
        for (const part of set.split(', ')) {
          expect(part).toMatch(/^\/photos\/[a-z]+-\d+\.(avif|webp) \d+w$/);
        }
      }
      expect(p.srcSet.webp.split(', ').map((s) => s.split(' ')[0])).toContain(p.src);
      expect(p.width).toBeGreaterThan(0);
      expect(p.height).toBeGreaterThan(0);
    });
  }
});
