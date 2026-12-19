import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { formatWeeklyHours } from '@/lib/opening-hours';

export function VisitInfo({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const a = site.address;
  return (
    <section className="bg-fg text-bg py-16">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{t.home.visitTitle}</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="text-on-fg-accent font-semibold">{t.home.hours}</h3>
            <p className="mt-1 text-lg">{formatWeeklyHours(site.hours, locale)}</p>
          </div>
          <div>
            <h3 className="text-on-fg-accent font-semibold">{t.home.address}</h3>
            <address className="mt-1 text-lg not-italic">
              {site.name}
              <br />
              {a.street}
              <br />
              {a.zip} {a.city}
            </address>
            <a
              href={a.mapsUrl}
              target="_blank"
              rel="noopener"
              className="bg-bg text-fg mt-4 inline-flex min-h-12 items-center rounded-full px-6 font-semibold"
            >
              {t.home.route}
              <span className="sr-only"> ({t.home.newTab})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
