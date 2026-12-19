import { OrderWays } from '@/components/home/OrderWays';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';
import { PageHeader } from './PageHeader';

export function OrderView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).orderPage;
  return (
    <>
      <PageHeader title={t.title} intro={t.intro} />
      <OrderWays locale={locale} variant="full" />
    </>
  );
}
