import { Mandala } from '@/components/motion/Mandala';
import { Reveal } from '@/components/motion/Reveal';
import { getDictionary } from '@/i18n';
import { href } from '@/i18n/routes';
import type { Locale } from '@/i18n/locale';
import { formatPrice, getMenu, type MenuItem } from '@/lib/menu';

const NRS = ['550', '601', '504', '455'];

export function Highlights({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const menu = getMenu(locale);
  const found = NRS.flatMap((nr) =>
    menu.categories.flatMap((c) => c.items.filter((i) => i.nr === nr).map((item) => ({ item, cat: c.id }))),
  );
  const [lead, ...rest] = found as { item: MenuItem; cat: string }[];
  if (!lead) return null;

  const card = ({ item, cat }: { item: MenuItem; cat: string }, big: boolean) => (
    <li
      key={item.nr}
      className={`border-bg/30 relative flex flex-col overflow-hidden rounded-2xl border p-6 ${big ? 'md:col-span-3' : ''}`}
    >
      <Mandala variant="corner" className="text-on-fg-accent absolute top-0 right-0 w-16 opacity-80" />
      <p className="text-on-fg-accent text-sm font-semibold">
        {item.signature ? t.menu.houseFavourite : `Nr. ${item.nr}`}
      </p>
      <h3 className={`font-display mt-1 font-semibold ${big ? 'text-3xl' : 'text-xl'}`}>{item.name}</h3>
      <p className="mt-2 max-w-prose leading-relaxed">{item.description}</p>
      <p className="mt-auto flex items-center justify-between gap-4 pt-5">
        <span className="font-display text-xl">{formatPrice(item.price, locale)}</span>
        <a href={`${href('menu', locale)}#cat-${cat}`} className="text-on-fg-accent inline-flex min-h-11 items-center py-2 font-semibold underline underline-offset-4">
          {t.home.toMenuItem}
          <span className="sr-only"> – {item.name}</span>
        </a>
      </p>
    </li>
  );

  return (
    <section className="bg-fg text-bg py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <h2 className="font-display text-3xl font-semibold md:text-4xl">{t.home.highlightsTitle}</h2>
          <p className="mt-3 max-w-2xl text-lg">{t.home.highlightsLead}</p>
        </Reveal>
        <ul className="mt-8 grid list-none gap-4 p-0 md:grid-cols-3">
          {card(lead, true)}
          {rest.map((f) => card(f, false))}
        </ul>
        <p className="mt-8">
          <a href={href('menu', locale)} className="text-on-fg-accent inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {t.cta.menu}
          </a>
        </p>
      </div>
    </section>
  );
}
