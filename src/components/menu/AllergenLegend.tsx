import type { Dictionary } from '@/i18n';
import type { AllergenCode } from '@/lib/menu';

export function AllergenLegend({ allergens, t }: { allergens: Record<AllergenCode, string>; t: Dictionary['menu'] }) {
  return (
    <section aria-labelledby="allergen-legend" className="mt-12">
      <h2 id="allergen-legend" className="font-display text-xl font-semibold">
        {t.allergenLegend}
      </h2>
      <dl className="mt-3 grid gap-x-8 gap-y-1 text-sm sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(allergens) as AllergenCode[]).map((code) => (
          <div key={code} className="flex gap-2">
            <dt className="text-on-bg-accent w-5 font-semibold">{code}</dt>
            <dd className="text-muted">{allergens[code]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
