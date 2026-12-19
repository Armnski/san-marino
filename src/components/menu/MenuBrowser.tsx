"use client";

import { useMemo, useRef, useState } from "react";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/locale";
import {
  countItems,
  filterMenu,
  type AllergenCode,
  type MenuCategory,
  type MenuFilter,
} from "@/lib/menu";
import { MenuCategoryNav } from "./MenuCategoryNav";
import { MenuFilters } from "./MenuFilters";
import { MenuItemRow } from "./MenuItemRow";

const NONE: MenuFilter = {
  vegetarian: false,
  veganPossible: false,
  excludeAllergens: [],
};

export function MenuBrowser({
  categories,
  allergens,
  locale,
  t,
}: {
  categories: MenuCategory[];
  allergens: Record<AllergenCode, string>;
  locale: Locale;
  t: Dictionary["menu"];
}) {
  const filtersRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<MenuFilter>(NONE);
  const visible = useMemo(
    () => filterMenu(categories, filter),
    [categories, filter],
  );
  const total = countItems(visible);
  const counts = useMemo(
    () => ({
      vegetarian: countItems(
        filterMenu(categories, { ...NONE, vegetarian: true }),
      ),
      veganPossible: countItems(
        filterMenu(categories, { ...NONE, veganPossible: true }),
      ),
    }),
    [categories],
  );

  return (
    <div>
      <div ref={filtersRef}>
        <MenuFilters
          filter={filter}
          onChange={setFilter}
          onReset={() => setFilter(NONE)}
          allergens={allergens}
          counts={counts}
          total={total}
          t={t}
        />
      </div>
      {visible.length > 0 && <MenuCategoryNav categories={visible} label={t.categories} />}
      {visible.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-xl">{t.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setFilter(NONE);
              filtersRef.current?.querySelector("button")?.focus();
            }}
            className="bg-primary text-on-primary mt-5 min-h-11 rounded-full px-6 font-semibold"
          >
            {t.reset}
          </button>
        </div>
      ) : (
        visible.map((c) => (
          <section key={c.id} aria-labelledby={`cat-${c.id}`} className="pt-10">
            <h2
              id={`cat-${c.id}`}
              className="font-display scroll-mt-20 text-2xl font-semibold md:text-3xl"
            >
              {c.title}
            </h2>
            {c.subtitle ? (
              <p className="text-muted mt-1">{c.subtitle}</p>
            ) : null}
            <ul className="mt-3">
              {c.items.map((i) => (
                <MenuItemRow
                  key={i.nr}
                  item={i}
                  locale={locale}
                  t={t}
                  allergens={allergens}
                />
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
