import deJson from '@/data/menu.de.json';
import enJson from '@/data/menu.en.json';
import { site } from '@/config/site';
import type { Locale } from '@/i18n/locale';

export type AllergenCode = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H' | 'I' | 'J' | 'K' | 'L' | 'M' | 'N';
export type Spice = 'mild' | 'pikant' | 'scharf';

export type MenuItem = {
  nr: string;
  name: string;
  description: string;
  price: number;
  allergens: AllergenCode[];
  vegetarian?: boolean;
  vegan?: boolean;
  veganPossible?: boolean;
  spice?: Spice;
  signature?: boolean;
  size?: string;
  asterisk?: boolean;
  note?: string;
};

export type MenuCategory = {
  id: string;
  cuisine: 'indian' | 'italian';
  title: string;
  subtitle?: string;
  items: MenuItem[];
};

export type Menu = {
  meta: {
    source: string;
    transcribed: string;
    currency: string;
    priceNote: string;
    disclaimer: string;
    deliveryNote: string;
    cateringNote: string;
    openQuestions: string[];
  };
  allergens: Record<AllergenCode, string>;
  categories: MenuCategory[];
};

export type MenuFilter = {
  vegetarian: boolean;
  veganPossible: boolean;
  excludeAllergens: AllergenCode[];
};

const menus: Record<Locale, Menu> = {
  de: deJson as unknown as Menu,
  en: enJson as unknown as Menu,
};

export function getMenu(locale: Locale): Menu {
  const menu = menus[locale];
  return {
    ...menu,
    categories: menu.categories.filter((c) => c.cuisine === 'indian' || site.features.italian),
  };
}

export function filterMenu(categories: MenuCategory[], f: MenuFilter): MenuCategory[] {
  const keep = (i: MenuItem) =>
    (!f.vegetarian || !!i.vegetarian || !!i.vegan) &&
    (!f.veganPossible || !!i.veganPossible || !!i.vegan) &&
    !i.allergens.some((a) => f.excludeAllergens.includes(a));
  return categories
    .map((c) => ({ ...c, items: c.items.filter(keep) }))
    .filter((c) => c.items.length > 0);
}

export function formatPrice(price: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === 'de' ? 'de-DE' : 'en-GB', {
    style: 'currency',
    currency: 'EUR',
  }).format(price);
}

export function countItems(categories: MenuCategory[]): number {
  return categories.reduce((n, c) => n + c.items.length, 0);
}

export type Highlight = { item: MenuItem; cat: string };

/** Configured highlight dishes (site.highlights); the lead is the signature dish, else the first found. */
export function getHighlights(locale: Locale): { lead: Highlight; rest: Highlight[] } | null {
  const menu = getMenu(locale);
  const found: Highlight[] = site.highlights.flatMap((nr) =>
    menu.categories.flatMap((c) => c.items.filter((i) => i.nr === nr).map((item) => ({ item, cat: c.id }))),
  );
  const lead = found.find((f) => f.item.signature) ?? found[0];
  if (!lead) return null;
  return { lead, rest: found.filter((f) => f !== lead) };
}
