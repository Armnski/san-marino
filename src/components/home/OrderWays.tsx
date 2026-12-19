import Link from 'next/link';
import { site } from '@/config/site';
import { getDictionary } from '@/i18n';
import { href } from '@/i18n/routes';
import type { Locale } from '@/i18n/locale';

const row = 'flex min-h-12 items-center justify-between gap-4 rounded-xl border-2 border-fg/30 px-5 py-3 font-semibold';

export function OrderWays({
  locale,
  variant,
}: {
  locale: Locale;
  variant: 'teaser' | 'full';
}) {
  const t = getDictionary(locale);
  const h = t.home;
  const p = t.orderPage;
  const full = variant === 'full';
  const min = String(site.order.minOrderEur);
  const ext = { target: '_blank', rel: 'noopener' } as const;
  const hint = (
    <span className="sr-only"> ({h.newTab})</span>
  );
  return (
    <section aria-labelledby="order-ways" className="mx-auto max-w-3xl px-4 py-16 md:py-20">
      <h2 id="order-ways" className="font-display text-3xl font-semibold md:text-4xl">
        {full ? p.waysTitle : h.orderTitle}
      </h2>
      {!full && site.order.freeDelivery && <p className="mt-3 text-lg">{h.orderLead.replace('{min}', min)}</p>}
      <ol className="mt-6 flex list-none flex-col gap-3 p-0">
        <li>
          <a
            href={site.phone.href}
            className="bg-primary text-on-primary flex min-h-16 items-center justify-between gap-4 rounded-xl px-5 py-4 text-lg font-semibold"
          >
            <span>{h.orderPhone}</span>
            <span className="font-display text-xl">{site.phone.display}</span>
          </a>
        </li>
        <li>
          <a href={site.order.ownShop} {...ext} className={row}>
            <span>{h.orderOwnShop}{hint}</span>
            <span className="text-muted text-sm font-normal" aria-hidden="true">{h.orderOwnShopHint} ↗</span>
          </a>
        </li>
        <li>
          <a href={site.order.lieferando} {...ext} className={row}>
            <span>{h.orderLieferando}{hint}</span>
            <span aria-hidden="true">↗</span>
          </a>
        </li>
        <li className="border-fg/30 rounded-xl border-2 px-5 py-3">
          <p className="font-semibold">{h.orderPickup}</p>
          <p className="text-muted text-sm">{h.orderPickupHint}</p>
        </li>
      </ol>
      {full && site.order.freeDelivery && (
        <p className="mt-6 text-lg font-semibold">{p.freeNote.replace('{min}', min)}</p>
      )}
      {full && site.order.deliveryAreas.length > 0 && (
        <div className="mt-4">
          <h3 className="font-display text-xl font-semibold">{p.areasTitle}</h3>
          <ul className="mt-2 list-disc pl-6">
            {site.order.deliveryAreas.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}
      {!full && (
        <p className="mt-6">
          <Link href={href('order', locale)} className="text-on-bg-accent inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {h.orderAll}
          </Link>
        </p>
      )}
    </section>
  );
}
