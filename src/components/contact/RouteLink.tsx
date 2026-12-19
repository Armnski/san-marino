import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';

export function RouteLink({ locale, className }: { locale: Locale; className: string }) {
  const h = getDictionary(locale).home;
  return (
    <a href={site.address.mapsUrl} target="_blank" rel="noopener" className={className}>
      {h.route}
      <span className="sr-only"> ({h.newTab})</span>
    </a>
  );
}
