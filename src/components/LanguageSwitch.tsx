'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { alternatePath } from '@/i18n/routes';

export function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = getDictionary(locale).nav;
  const target: Locale = locale === 'de' ? 'en' : 'de';
  return (
    <Link
      href={alternatePath(pathname ?? '/', target)}
      hrefLang={target}
      lang={target}
      aria-label={t.languageLabel}
      className="inline-flex h-11 min-w-11 items-center justify-center rounded-full border border-fg/40 px-3 text-sm font-semibold"
    >
      {t.language}
    </Link>
  );
}
