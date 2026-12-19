import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { PageHeader } from './PageHeader';

export function CelebrationsView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).celebPage;
  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
        <ul className="grid list-none gap-6 p-0 md:grid-cols-2">
          {t.sections.map((s) => (
            <li key={s.title} className="border-fg/30 rounded-2xl border-2 p-6">
              <h2 className="font-display text-2xl font-semibold">{s.title}</h2>
              <p className="mt-2 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
      <section className="bg-fg text-bg py-14">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-display text-3xl font-semibold">{t.ctaTitle}</h2>
          <p className="mt-3 text-lg">{t.ctaText}</p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={site.phone.href}
              className="bg-primary text-on-primary inline-flex min-h-12 items-center rounded-full px-6 font-semibold"
            >
              {getDictionary(locale).cta.call} · {site.phone.display}
            </a>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent(t.mailSubject)}`}
              className="bg-bg text-fg inline-flex min-h-12 items-center rounded-full px-6 font-semibold"
            >
              {t.mail}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
