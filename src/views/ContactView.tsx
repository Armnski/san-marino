import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { formatWeeklyHours } from '@/lib/opening-hours';
import { PageHeader } from './PageHeader';

export function ContactView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const c = t.contactPage;
  const a = site.address;
  const link = 'text-on-bg-accent inline-flex min-h-11 items-center font-semibold underline underline-offset-4';
  return (
    <>
      <PageHeader title={c.title} intro={c.intro} />
      <div className="mx-auto grid max-w-4xl gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
        <section aria-labelledby="c-address">
          <h2 id="c-address" className="font-display text-2xl font-semibold">{t.home.address}</h2>
          <address className="mt-2 text-lg not-italic">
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
            className="bg-primary text-on-primary mt-4 inline-flex min-h-12 items-center rounded-full px-6 font-semibold"
          >
            {t.home.route}
            <span className="sr-only"> ({t.home.newTab})</span>
          </a>
          <h3 className="font-display mt-8 text-xl font-semibold">{c.arrivalTitle}</h3>
          <p className="text-muted mt-1">{c.arrivalNote}</p>
        </section>
        <section aria-labelledby="c-contact">
          <h2 id="c-contact" className="font-display text-2xl font-semibold">{t.footer.contact}</h2>
          <dl className="mt-2 text-lg">
            <dt className="text-muted text-sm">{c.phone}</dt>
            <dd><a href={site.phone.href} className={link}>{site.phone.display}</a></dd>
            <dt className="text-muted mt-2 text-sm">{c.mobile}</dt>
            <dd><a href={site.mobile.href} className={link}>{site.mobile.display}</a></dd>
            <dt className="text-muted mt-2 text-sm">{c.email}</dt>
            <dd><a href={`mailto:${site.email}`} className={link}>{site.email}</a></dd>
          </dl>
          <h2 className="font-display mt-8 text-2xl font-semibold">{t.home.hours}</h2>
          <p className="mt-2 text-lg">{formatWeeklyHours(site.hours, locale)}</p>
        </section>
      </div>
    </>
  );
}
