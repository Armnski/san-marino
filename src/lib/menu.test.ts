import { describe, expect, it } from 'vitest';
import de from '@/data/menu.de.json';
import en from '@/data/menu.en.json';
import { site } from '@/config/site';
import { countItems, filterMenu, formatPrice, getHighlights, getMenu, type MenuFilter } from '@/lib/menu';

const none: MenuFilter = { vegetarian: false, veganPossible: false, excludeAllergens: [] };
const nrs = (cats: { items: { nr: string }[] }[]) => cats.flatMap((c) => c.items.map((i) => i.nr));
const all = getMenu('de').categories;

describe('formatPrice', () => {
  it('formats de and en', () => {
    expect(formatPrice(15.9, 'de')).toBe('15,90\u00a0€');
    expect(formatPrice(15.9, 'en')).toBe('€15.90');
  });
});

describe('getMenu', () => {
  it('contains only indian categories while italian flag is off', () => {
    for (const l of ['de', 'en'] as const)
      expect(getMenu(l).categories.every((c) => c.cuisine === 'indian')).toBe(true);
  });
});

describe('filterMenu', () => {
  it('no filter keeps everything', () => {
    expect(nrs(filterMenu(all, none))).toEqual(nrs(all));
  });
  it('vegetarian includes vegan, excludes meat', () => {
    const r = nrs(filterMenu(all, { ...none, vegetarian: true }));
    expect(r).toContain('500');
    expect(r).toContain('501');
    expect(r).not.toContain('550');
  });
  it('veganPossible lists exactly the vegan-capable dishes', () => {
    expect(nrs(filterMenu(all, { ...none, veganPossible: true }))).toEqual([
      '450', '455', '501', '509', '512', '513', '516', '616',
    ]);
  });
  it('excludes allergen G and drops empty categories', () => {
    const r = filterMenu(all, { ...none, excludeAllergens: ['G'] });
    expect(r.flatMap((c) => c.items).some((i) => i.allergens.includes('G'))).toBe(false);
    expect(r.find((c) => c.id === 'getraenke')).toBeUndefined();
  });
  it('combines veganPossible with G and H exclusion', () => {
    const r = filterMenu(all, { ...none, veganPossible: true, excludeAllergens: ['G', 'H'] });
    const items = r.flatMap((c) => c.items);
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((i) => !i.allergens.includes('G') && !i.allergens.includes('H'))).toBe(true);
    expect(r.every((c) => c.items.length > 0)).toBe(true);
  });
  it('can yield no results', () => {
    const meat = all.filter((c) => ['chicken', 'lamm', 'ente'].includes(c.id));
    expect(filterMenu(meat, { ...none, veganPossible: true })).toEqual([]);
  });
});

describe('menu data consistency', () => {
  const dnrs = nrs(de.categories as never);
  it('de and en share nr values and categories', () => {
    expect(nrs(en.categories as never)).toEqual(dnrs);
    expect(en.categories.map((c) => c.id)).toEqual(de.categories.map((c) => c.id));
  });
  it('all allergen codes are defined', () => {
    for (const m of [de, en]) {
      const codes = Object.keys(m.allergens);
      for (const c of m.categories) for (const i of c.items) for (const a of i.allergens) expect(codes).toContain(a);
    }
    expect(Object.keys(en.allergens)).toEqual(Object.keys(de.allergens));
  });
});

describe('countItems', () => {
  it('counts all dishes and filtered hits', () => {
    expect(countItems(all)).toBe(56);
    expect(countItems(filterMenu(all, { ...none, veganPossible: true }))).toBe(8);
    expect(countItems([])).toBe(0);
  });
});

describe('highlights', () => {
  it('every configured number exists in both menus', () => {
    for (const m of [de, en]) {
      const all = nrs(m.categories as never);
      for (const nr of site.highlights) expect(all).toContain(nr);
    }
  });
  it('the first configured highlight is the signature dish and leads', () => {
    for (const l of ['de', 'en'] as const) {
      const h = getHighlights(l)!;
      expect(h.lead.item.nr).toBe(site.highlights[0]);
      expect(h.lead.item.signature).toBe(true);
      expect(h.rest).toHaveLength(site.highlights.length - 1);
    }
  });
});
