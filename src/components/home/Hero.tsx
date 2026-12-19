import Link from 'next/link';
import { BrandLockup } from '@/components/BrandLockup';
import { Photo } from '@/components/Photo';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { href } from '@/i18n/routes';
import type { Locale } from '@/i18n/locale';
import { photos } from '@/lib/photos';

const btn = 'inline-flex min-h-12 items-center justify-center rounded-full px-6 font-semibold';

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className="mx-auto mt-3 grid max-w-6xl gap-6 px-4 md:grid-cols-2 md:items-stretch md:gap-10">
      <div className="overflow-hidden rounded-2xl md:order-2">
        <Photo
          photo={photos.gastraum}
          alt={t.home.heroAlt}
          sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
          priority
          className="aspect-[16/10] h-full w-full object-cover md:aspect-auto"
        />
      </div>
      <div className="flex flex-col justify-center gap-6 py-2 md:order-1 md:py-8">
        <h1 className="m-0">
          <BrandLockup size="lg" />
        </h1>
        <p className="font-display max-w-md text-xl leading-snug md:text-2xl">{t.home.promise}</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={site.phone.href} className={`${btn} bg-primary text-on-primary`}>
            {t.cta.call} · {site.phone.display}
          </a>
          <Link href={href('menu', locale)} className={`${btn} border-fg border-2`}>
            {t.cta.menu}
          </Link>
          <Link href={href('reserve', locale)} className={`${btn} border-fg border-2`}>
            {t.cta.reserve}
          </Link>
        </div>
      </div>
    </section>
  );
}
