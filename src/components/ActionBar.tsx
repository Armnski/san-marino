import Link from 'next/link';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { routes } from '@/i18n/routes';

const item = 'flex flex-1 items-center justify-center px-2 text-center text-sm font-semibold leading-tight';

export function ActionBar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-fg/20 bg-bg md:hidden"
      style={{ height: 'var(--action-bar-h)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <a href={site.phone.href} className={`${item} bg-primary text-on-primary`}>
        {t.cta.call}
      </a>
      <Link href={routes.menu[locale]} className={item}>
        {t.cta.menu}
      </Link>
      <Link href={routes.reserve[locale]} className={`${item} bg-fg text-bg`}>
        {t.cta.reserve}
      </Link>
    </div>
  );
}
