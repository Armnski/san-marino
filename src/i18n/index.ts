import type { Locale } from './locale';
import { site } from '@/config/site';
import { de } from './de';
import type { Dictionary } from './de';
import { en } from './en';

export type { Dictionary };

// Facts that live in site config are substituted into the copy at build time
// ({years}, {since}, {seats}); the site is rebuilt yearly, so the year count stays current.
function fill<T>(value: T, vars: Record<string, string>): T {
  if (typeof value === 'string') {
    return value.replace(/\{(years|since|seats)\}/g, (_, k: string) => vars[k]) as T;
  }
  if (Array.isArray(value)) return value.map((v) => fill(v, vars)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, vars)])) as T;
  }
  return value;
}

const vars = {
  years: String(new Date().getFullYear() - site.since),
  since: String(site.since),
  seats: String(site.seats),
};

const dictionaries: Record<Locale, Dictionary> = { de: fill(de, vars), en: fill(en, vars) };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
