import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';

export function SkipLink({ locale }: { locale: Locale }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-primary focus:px-4 focus:py-3 focus:text-on-primary"
    >
      {getDictionary(locale).a11y.skipToContent}
    </a>
  );
}
