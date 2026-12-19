'use client';

import { useRef } from 'react';
import type { Dictionary } from '@/i18n';
import type { AllergenCode, MenuFilter } from '@/lib/menu';

const chip = (on: boolean) =>
  `inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold ${
    on ? 'bg-primary text-on-primary border-primary' : 'border-fg/40 hover:bg-fg/10'
  }`;

export function MenuFilters({
  filter,
  onChange,
  onReset,
  allergens,
  counts,
  total,
  t,
}: {
  filter: MenuFilter;
  onChange: (f: MenuFilter) => void;
  onReset: () => void;
  allergens: Record<AllergenCode, string>;
  counts: { vegetarian: number; veganPossible: number };
  total: number;
  t: Dictionary['menu'];
}) {
  const firstRef = useRef<HTMLButtonElement>(null);
  const reset = () => {
    onReset();
    firstRef.current?.focus();
  };
  const active = filter.vegetarian || filter.veganPossible || filter.excludeAllergens.length > 0;
  const toggleAllergen = (a: AllergenCode) =>
    onChange({
      ...filter,
      excludeAllergens: filter.excludeAllergens.includes(a)
        ? filter.excludeAllergens.filter((x) => x !== a)
        : [...filter.excludeAllergens, a],
    });
  return (
    <section aria-label={t.filterLabel} className="mt-6">
      <h2 className="sr-only">{t.filters}</h2>
      <div className="flex flex-wrap items-center gap-2">
        <button ref={firstRef} type="button" aria-pressed={filter.vegetarian} className={chip(filter.vegetarian)} onClick={() => onChange({ ...filter, vegetarian: !filter.vegetarian })}>
          {t.vegetarian} <span className="opacity-80">({counts.vegetarian})</span>
        </button>
        <button type="button" aria-pressed={filter.veganPossible} className={chip(filter.veganPossible)} onClick={() => onChange({ ...filter, veganPossible: !filter.veganPossible })}>
          {t.veganPossible} <span className="opacity-80">({counts.veganPossible})</span>
        </button>
        {active ? (
          <button type="button" onClick={reset} className="min-h-11 px-3 text-sm font-semibold underline underline-offset-2">
            {t.reset}
          </button>
        ) : null}
      </div>
      <details className="mt-3">
        <summary className="text-muted inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold">
          {t.excludeAllergens}
          {filter.excludeAllergens.length > 0 ? ` (${filter.excludeAllergens.length})` : ''}
        </summary>
        <fieldset className="mt-1">
          <legend className="sr-only">{t.without}</legend>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(allergens) as AllergenCode[]).map((a) => {
              const on = filter.excludeAllergens.includes(a);
              return (
                <button
                  key={a}
                  type="button"
                  aria-pressed={on}
                  aria-label={`${t.without} ${t.allergenShort[a]} (${a})`}
                  onClick={() => toggleAllergen(a)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm font-semibold ${
                    on ? 'bg-primary text-on-primary border-primary' : 'border-fg/40 hover:bg-fg/10'
                  }`}
                >
                  {t.allergenShort[a]}
                  <span aria-hidden="true" className="text-xs opacity-75">{a}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </details>
      <p role="status" aria-live="polite" className="text-muted mt-3 text-sm">
        {(total === 1 ? t.hitsOne : t.hits).replace('{n}', String(total))}
      </p>
    </section>
  );
}
