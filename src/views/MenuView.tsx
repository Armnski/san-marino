import { Mandala } from '@/components/motion/Mandala';
import { AllergenLegend } from '@/components/menu/AllergenLegend';
import { MenuBrowser } from '@/components/menu/MenuBrowser';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { getMenu } from '@/lib/menu';

export function MenuView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const menu = getMenu(locale);
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-16">
      <h1 className="font-display text-center text-4xl font-semibold md:text-5xl">{t.nav.menu}</h1>
      <Mandala variant="divider" className="text-on-bg-accent mx-auto mt-5 w-60" />
      <div className="mt-6 text-center">
        <a
          href={site.menuPdf.href}
          download
          className="bg-primary text-on-primary inline-flex min-h-11 items-center rounded-full px-6 font-semibold"
        >
          {t.menu.download}
          <span className="ml-2 text-sm font-normal">
            · {t.menu.downloadMeta.replace('{size}', site.menuPdf.sizeMb.toLocaleString(locale === 'de' ? 'de-DE' : 'en-GB', { minimumFractionDigits: 1 }))}
          </span>
        </a>
      </div>
      <MenuBrowser categories={menu.categories} allergens={menu.allergens} locale={locale} t={t.menu} />
      <AllergenLegend allergens={menu.allergens} t={t.menu} />
      <p className="text-muted mt-8 text-sm">{menu.meta.priceNote}</p>
      <p className="text-muted mt-1 text-sm">{menu.meta.disclaimer}</p>
    </div>
  );
}
