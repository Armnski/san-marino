import { ReservationOptions } from '@/components/ReservationOptions';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { PageHeader } from './PageHeader';

export function ReserveView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).reservePage;
  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <ReservationOptions locale={locale} />
    </>
  );
}
