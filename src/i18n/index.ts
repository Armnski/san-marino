import type { Locale } from './locale';
import { de } from './de';
import type { Dictionary } from './de';
import { en } from './en';

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { de, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
