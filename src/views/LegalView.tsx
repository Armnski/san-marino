import { Fill } from '@/components/legal/Missing';
import { AddressBlock } from '@/components/contact/AddressBlock';
import { site } from '@/config/site';
import type { Locale } from '@/i18n/locale';
import { PageHeader } from './PageHeader';

const link = 'text-on-bg-accent font-semibold underline underline-offset-4';

export function LegalView({ locale }: { locale: Locale }) {
  const de = locale === 'de';
  const l = site.legal;
  return (
    <>
      <PageHeader
        title={de ? 'Impressum' : 'Legal notice'}
        intro={de ? 'Angaben gemäß § 5 DDG' : 'Information pursuant to § 5 DDG (German Digital Services Act)'}
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 text-lg leading-relaxed">
        {!de && (
          <p className="text-muted text-base" lang="en">
            Translation for convenience. The German version is authoritative.
          </p>
        )}
        <section aria-labelledby="l-provider">
          <h2 id="l-provider" className="font-display text-2xl font-semibold">{de ? 'Anbieter' : 'Provider'}</h2>
          <p className="mt-2">
            {site.name}
          </p>
          <AddressBlock showName={false} className="mt-1" />
          <p className="mt-2">
            {de ? 'Inhaber/Vertretungsberechtigt: ' : 'Owner / authorised representative: '}
            <Fill value={l.ownerName} label={de ? 'Inhaber' : 'Owner'} locale={locale} />
          </p>
          <p className="mt-1">
            {de ? 'Rechtsform: ' : 'Legal form: '}
            <Fill value={l.legalForm} label={de ? 'Rechtsform' : 'Legal form'} locale={locale} />
          </p>
        </section>
        <section aria-labelledby="l-contact">
          <h2 id="l-contact" className="font-display text-2xl font-semibold">{de ? 'Kontakt' : 'Contact'}</h2>
          <p className="mt-2">
            {de ? 'Telefon: ' : 'Phone: '}
            <a href={site.phone.href} className={link}>{site.phone.display}</a>
          </p>
          <p className="mt-1">
            {de ? 'Mobil: ' : 'Mobile: '}
            <a href={site.mobile.href} className={link}>{site.mobile.display}</a>
          </p>
          <p className="mt-1">
            E-Mail: <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
          </p>
        </section>
        {l.register.trim() && (
          <section aria-labelledby="l-reg">
            <h2 id="l-reg" className="font-display text-2xl font-semibold">
              {de ? 'Registereintrag' : 'Commercial register'}
            </h2>
            <p className="mt-2">{l.register}</p>
          </section>
        )}
        {l.supervisoryAuthority.trim() && (
          <section aria-labelledby="l-auth">
            <h2 id="l-auth" className="font-display text-2xl font-semibold">
              {de ? 'Aufsichtsbehörde' : 'Supervisory authority'}
            </h2>
            <p className="mt-2">{l.supervisoryAuthority}</p>
          </section>
        )}
        <section aria-labelledby="l-vat">
          <h2 id="l-vat" className="font-display text-2xl font-semibold">
            {de ? 'Umsatzsteuer-ID' : 'VAT ID'}
          </h2>
          <p className="mt-2">
            {de ? 'Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ' : 'VAT identification number pursuant to § 27a UStG: '}
            <Fill value={l.vatId} label={de ? 'USt-IdNr.' : 'VAT ID'} locale={locale} />
          </p>
        </section>
        <section aria-labelledby="l-resp">
          <h2 id="l-resp" className="font-display text-2xl font-semibold">
            {de ? 'Verantwortlich für den Inhalt (§ 18 Abs. 2 MStV)' : 'Responsible for content (§ 18 (2) MStV)'}
          </h2>
          <p className="mt-2">
            <Fill value={l.responsible} label={de ? 'Verantwortliche Person' : 'Responsible person'} locale={locale} />
          </p>
          <AddressBlock showName={false} className="mt-1" />
        </section>
        <section aria-labelledby="l-dispute">
          <h2 id="l-dispute" className="font-display text-2xl font-semibold">
            {de ? 'Verbraucherstreitbeilegung' : 'Consumer dispute resolution'}
          </h2>
          <p className="mt-2">
            <Fill
              value={l.disputeResolution}
              label={de ? 'Teilnahme an Streitbeilegung' : 'Participation in dispute resolution'}
              locale={locale}
            />
          </p>
        </section>
      </div>
    </>
  );
}
