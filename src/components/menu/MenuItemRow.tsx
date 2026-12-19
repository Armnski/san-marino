import type { Dictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { formatPrice, type AllergenCode, type MenuItem, type Spice } from '@/lib/menu';

const CHILIES: Record<Spice, number> = { mild: 1, pikant: 2, scharf: 3 };

function Chili({ count }: { count: number }) {
  return (
    <svg viewBox={`0 0 ${count * 14} 16`} width={count * 14} height={16} aria-hidden="true" focusable="false" className="inline-block">
      {Array.from({ length: count }, (_, i) => (
        <path key={i} transform={`translate(${i * 14} 0)`} fill="currentColor" d="M9.5 1.2c.4-.5 1.2-.4 1.2.3 0 .8-.6 1.4-1.3 1.7C10.6 5.5 9.2 11 3.2 14.6c-.9.5-1.7-.5-1-1.2 3.4-3 4.2-6.2 4.4-8.8C6.7 3.2 8.6 2.6 9.5 1.2z" />
      ))}
    </svg>
  );
}

function Leaf() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} aria-hidden="true" focusable="false" className="inline-block">
      <path fill="currentColor" d="M14 2C7 2 2.5 5 2.5 9.5c0 1.2.4 2.2 1 3L2 14.5l1.1.6 1.5-1.8c.8.4 1.7.6 2.7.6C12 13.9 14 8 14 2z" />
    </svg>
  );
}

export function MenuItemRow({
  item,
  locale,
  t,
  allergens,
}: {
  item: MenuItem;
  locale: Locale;
  t: Dictionary['menu'];
  allergens: Record<AllergenCode, string>;
}) {
  return (
    <li className="border-b border-fg/15 py-4">
      <div className="flex items-baseline gap-3">
        <span className="min-w-10 text-sm font-semibold text-on-bg-accent tabular-nums">{item.nr}</span>
        <h3 className="font-display min-w-0 flex-1 text-lg leading-snug font-semibold">{item.name}</h3>
        <span className="font-semibold whitespace-nowrap tabular-nums">{formatPrice(item.price, locale)}</span>
      </div>
      <div className="mt-1 pl-[3.25rem]">
        <p className="text-muted">
          {item.description}
          {item.size ? ` · ${item.size}` : ''}
        </p>
        {item.note ? <p className="text-muted mt-1 text-sm italic">{item.note}</p> : null}
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
          {item.signature ? (
            <span className="bg-primary text-on-primary rounded-full px-2.5 py-0.5 text-xs font-semibold">
              {t.houseFavourite}
            </span>
          ) : null}
          {item.vegetarian || item.vegan ? (
            <span className="text-green inline-flex items-center gap-1 font-medium">
              <Leaf />
              {item.vegan ? 'Vegan' : t.vegetarian}
            </span>
          ) : null}
          {item.veganPossible && !item.vegan ? (
            <span className="text-green inline-flex items-center gap-1 font-medium">
              <Leaf />
              {t.veganPossible}
            </span>
          ) : null}
          {item.spice ? (
            <span className="text-on-bg-accent inline-flex items-center gap-1 font-medium">
              <Chili count={CHILIES[item.spice]} />
              <span className="sr-only">{t.spiceLabel}: </span>
              {t.spice[item.spice]}
            </span>
          ) : null}
          {item.allergens.length > 0 ? (
            <span className="text-muted tracking-wide">
              {item.allergens.map((a, i) => (
                <span key={a}>
                  <abbr title={allergens[a]} className="cursor-help underline decoration-dotted underline-offset-2">
                    {a}
                  </abbr>
                  {i < item.allergens.length - 1 ? ', ' : ''}
                </span>
              ))}
            </span>
          ) : null}
        </div>
      </div>
    </li>
  );
}
