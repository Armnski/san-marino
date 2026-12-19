import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';

/** Phase 1: phone (+ Google link when configured). Phase 2 replaces this component. */
export function ReservationOptions({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).reservePage;
  const google = site.reservation.googleUrl;
  return (
    <section aria-labelledby="reserve-call" className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <h2 id="reserve-call" className="font-display text-3xl font-semibold md:text-4xl">
        {t.callTitle}
      </h2>
      <a
        href={site.phone.href}
        className="bg-primary text-on-primary font-display mt-6 flex min-h-16 items-center justify-center rounded-xl px-5 py-4 text-3xl font-semibold"
      >
        {site.phone.display}
      </a>
      <p className="text-muted mt-2 text-sm">{t.callHint}</p>
      {google && (
        <p className="mt-4">
          <a
            href={google}
            target="_blank"
            rel="noopener"
            className="border-fg/30 inline-flex min-h-12 items-center rounded-full border-2 px-6 font-semibold"
          >
            {t.google}
            <span className="sr-only"> ({getDictionary(locale).home.newTab})</span>
          </a>
        </p>
      )}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="border-fg/30 rounded-xl border-2 p-5">
          <h3 className="font-display text-xl font-semibold">{t.groupsTitle}</h3>
          <p className="mt-2">{t.groupsText}</p>
        </div>
        <div className="border-fg/30 rounded-xl border-2 p-5">
          <h3 className="font-display text-xl font-semibold">{t.bowlingTitle}</h3>
          <p className="mt-2">{t.bowlingText}</p>
        </div>
      </div>
    </section>
  );
}
