import Link from 'next/link';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { routes } from '@/i18n/routes';
import { formatWeeklyHours } from '@/lib/opening-hours';
import { AddressBlock } from './contact/AddressBlock';
import { BrandLockup } from './BrandLockup';

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const social = [
    { label: 'Instagram', url: site.social.instagram },
    { label: 'Facebook', url: site.social.facebook },
    { label: 'Google', url: site.social.google },
  ].filter((s) => s.url);
  const link = 'inline-flex min-h-11 items-center underline';

  return (
    <footer className="bg-fg text-bg">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <BrandLockup size="sm" tone="light" />
          <p className="mt-3">{t.footer.tagline}</p>
        </div>
        <div>
          <h2 className="font-display text-lg">{t.footer.address}</h2>
          <AddressBlock showName={false} className="mt-2" />
          <a href={site.address.mapsUrl} className={link} target="_blank" rel="noopener noreferrer">
            Google Maps
            <span className="sr-only"> ({t.home.newTab})</span>
          </a>
        </div>
        <div>
          <h2 className="font-display text-lg">{t.footer.hours}</h2>
          <p className="mt-2">{formatWeeklyHours(site.hours, locale)}</p>
        </div>
        <div>
          <h2 className="font-display text-lg">{t.footer.contact}</h2>
          <ul className="mt-2">
            <li>
              <a href={site.phone.href} className={link}>
                {site.phone.display}
              </a>
            </li>
            <li>
              <a href={site.mobile.href} className={link}>
                {site.mobile.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.url} className={link} rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-bg/20">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-4 py-3 text-sm">
          <p>
            © {new Date().getFullYear()} {site.name}. {t.footer.rights}
          </p>
          <ul className="flex gap-4">
            <li>
              <Link href={routes.legal[locale]} className={link}>
                {t.footer.legal}
              </Link>
            </li>
            <li>
              <Link href={routes.privacy[locale]} className={link}>
                {t.footer.privacy}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
