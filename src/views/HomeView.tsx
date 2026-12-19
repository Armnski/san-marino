import { CelebrationsTeaser } from '@/components/home/CelebrationsTeaser';
import { Hero } from '@/components/home/Hero';
import { Highlights } from '@/components/home/Highlights';
import { Intro } from '@/components/home/Intro';
import { OrderWays } from '@/components/home/OrderWays';
import { VisitInfo } from '@/components/home/VisitInfo';
import type { Locale } from '@/i18n/locale';

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <Intro locale={locale} />
      <Highlights locale={locale} />
      <OrderWays locale={locale} variant="teaser" />
      <CelebrationsTeaser locale={locale} />
      <VisitInfo locale={locale} />
    </>
  );
}
