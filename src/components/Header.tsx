import Link from 'next/link';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { routes, type RouteKey } from '@/i18n/routes';
import { A11yMenu } from './A11yMenu';
import { BrandLockup } from './BrandLockup';
import { LanguageSwitch } from './LanguageSwitch';
import { NavOverlay } from './NavOverlay';
import { StatusBadge } from './StatusBadge';

const NAV_KEYS = ['home', 'menu', 'order', 'reserve', 'celebrations', 'contact'] as const satisfies readonly RouteKey[];

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <header className="border-b border-fg/15">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
        <Link href={routes.home[locale]} className="min-h-11 py-1">
          <BrandLockup size="sm" />
        </Link>
        <nav aria-label={t.nav.mainLabel} className="hidden md:block">
          <ul className="flex items-center gap-5">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <Link href={routes[key][locale]} className="inline-flex min-h-11 items-center hover:underline">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} />
          <A11yMenu locale={locale} />
          <NavOverlay locale={locale} />
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-3">
        <StatusBadge locale={locale} />
      </div>
    </header>
  );
}
