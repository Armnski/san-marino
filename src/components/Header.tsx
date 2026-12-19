import Link from 'next/link';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { routes, type RouteKey } from '@/i18n/routes';
import { NavLink } from './NavLink';
import { A11yMenu } from './A11yMenu';
import { BrandLockup } from './BrandLockup';
import { LanguageSwitch } from './LanguageSwitch';
import { NavOverlay } from './NavOverlay';

const NAV_KEYS = ['home', 'menu', 'order', 'reserve', 'celebrations', 'contact'] as const satisfies readonly RouteKey[];

export function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <header className="border-b border-fg/15">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-x-3 px-4 py-1.5">
        <Link href={routes.home[locale]} className="min-h-11 min-w-0 py-1">
          <BrandLockup size="sm" />
        </Link>
        <nav aria-label={t.nav.mainLabel} className="hidden md:block">
          <ul className="flex items-center gap-5">
            {NAV_KEYS.map((key) => (
              <li key={key}>
                <NavLink routeKey={key} locale={locale} className="inline-flex min-h-11 items-center hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline">
                  {t.nav[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch locale={locale} className="hidden md:inline-flex" />
          <A11yMenu locale={locale} />
          <NavOverlay locale={locale} />
        </div>
      </div>
    </header>
  );
}
