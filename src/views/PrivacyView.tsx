import type { ReactNode } from 'react';
import { Fill } from '@/components/legal/Missing';
import { AddressBlock } from '@/components/contact/AddressBlock';
import { site } from '@/config/site';
import type { Locale } from '@/i18n/locale';
import { href } from '@/i18n/routes';
import { PageHeader } from './PageHeader';

const link = 'text-on-bg-accent font-semibold underline underline-offset-4';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-2 space-y-3">{children}</div>
    </section>
  );
}

export function PrivacyView({ locale }: { locale: Locale }) {
  const de = locale === 'de';
  const mail = <a href={`mailto:${site.email}`} className={link}>{site.email}</a>;
  const ext = { rel: 'noopener noreferrer', target: '_blank' } as const;
  const rights = de
    ? [
        'Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)',
        'Berichtigung unrichtiger Daten (Art. 16 DSGVO)',
        'Löschung (Art. 17 DSGVO)',
        'Einschränkung der Verarbeitung (Art. 18 DSGVO)',
        'Datenübertragbarkeit (Art. 20 DSGVO)',
        'Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)',
      ]
    : [
        'access to your stored data (Art. 15 GDPR)',
        'rectification of inaccurate data (Art. 16 GDPR)',
        'erasure (Art. 17 GDPR)',
        'restriction of processing (Art. 18 GDPR)',
        'data portability (Art. 20 GDPR)',
        'objection to processing (Art. 21 GDPR)',
      ];
  return (
    <>
      <PageHeader
        title={de ? 'Datenschutzerklärung' : 'Privacy policy'}
        intro={
          de
            ? 'Wir halten die Datenverarbeitung auf dieser Website so klein wie möglich.'
            : 'We keep data processing on this website to an absolute minimum.'
        }
      />
      <div className="mx-auto max-w-3xl space-y-8 px-4 py-12 text-lg leading-relaxed">
        {!de && (
          <p className="text-muted text-base" lang="en">
            Translation for convenience. The German version is authoritative.
          </p>
        )}
        <Section id="p-controller" title={de ? '1. Verantwortlicher' : '1. Controller'}>
          <p>
            {site.name}, <Fill value={site.legal.ownerName} label={de ? 'Inhaber' : 'Owner'} locale={locale} />
          </p>
          <AddressBlock showName={false} />
          <p>
            {de ? 'Telefon: ' : 'Phone: '}
            <a href={site.phone.href} className={link}>{site.phone.display}</a>
            {' · E-Mail: '}
            {mail}
          </p>
          <p>
            {de ? 'Weitere Angaben finden Sie im ' : 'Further details are in the '}
            <a href={href('legal', locale)} className={link}>{de ? 'Impressum' : 'legal notice'}</a>.
          </p>
        </Section>
        <Section id="p-hosting" title={de ? '2. Hosting und Server-Logfiles' : '2. Hosting and server log files'}>
          <p>
            {de ? 'Diese Website ist eine statische Website und wird bei ' : 'This is a static website hosted by '}
            <Fill value={site.legal.hostingProvider} label={de ? 'Hosting-Anbieter' : 'Hosting provider'} locale={locale} />
            {de ? ' gehostet. ' : '. '}
            {de
              ? 'Beim Aufruf verarbeitet der Hosting-Anbieter technisch notwendige Daten (z. B. IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Browsertyp) in Server-Logfiles, um die Seite auszuliefern und die Sicherheit zu gewährleisten. Rechtsgrundlage ist unser berechtigtes Interesse an einem sicheren und stabilen Betrieb (Art. 6 Abs. 1 lit. f DSGVO). Die Logfiles werden gemäß den Vorgaben des Hosting-Anbieters gelöscht.'
              : 'When you visit the site, the hosting provider processes technically necessary data (e.g. IP address, date and time, requested page, browser type) in server log files in order to deliver the page and ensure security. The legal basis is our legitimate interest in secure and stable operation (Art. 6(1)(f) GDPR). Log files are deleted in accordance with the hosting provider’s policies.'}
          </p>
        </Section>
        <Section id="p-cookies" title={de ? '3. Keine Cookies, kein Tracking' : '3. No cookies, no tracking'}>
          <p>
            {de
              ? 'Wir setzen keine Cookies, keine Analyse- oder Tracking-Werkzeuge und keine Werbe-Dienste ein.'
              : 'We use no cookies, no analytics or tracking tools and no advertising services.'}
          </p>
        </Section>
        <Section id="p-local" title={de ? '4. Barrierefreiheits-Einstellungen' : '4. Accessibility settings'}>
          <p>
            {de
              ? 'Wenn Sie im Barrierefreiheits-Menü Einstellungen wählen (z. B. größere Schrift, weniger Animation), speichert Ihr Browser diese lokal im sogenannten localStorage unter dem Schlüssel „sm-a11y“. Die Daten verbleiben auf Ihrem Gerät und werden nicht an uns oder Dritte übertragen. Der Zugriff auf dieses Speichermedium ist nach § 25 Abs. 2 Nr. 2 TDDDG zulässig, da er unbedingt erforderlich ist, um die von Ihnen ausdrücklich gewünschte Barrierefreiheits-Funktion bereitzustellen. Sie können die Daten jederzeit in Ihren Browser-Einstellungen löschen.'
              : 'If you choose settings in the accessibility menu (e.g. larger text, reduced motion), your browser stores them locally in localStorage under the key “sm-a11y”. The data stays on your device and is not transmitted to us or to third parties. Under § 25(2) no. 2 TDDDG this storage is permitted because it is strictly necessary to provide the accessibility function you explicitly requested. You can delete the data at any time in your browser settings.'}
          </p>
        </Section>
        <Section id="p-fonts" title={de ? '5. Schriftarten' : '5. Fonts'}>
          <p>
            {de
              ? 'Die verwendeten Schriftarten werden von unserem eigenen Server ausgeliefert. Es erfolgt keine Verbindung zu Google oder anderen Schriftanbietern.'
              : 'The fonts used are served from our own server. No connection is made to Google or other font providers.'}
          </p>
        </Section>
        <Section id="p-external" title={de ? '6. Externe Links' : '6. External links'}>
          <p>
            {de
              ? 'Unsere Website enthält Links zu externen Seiten, z. B. zu unserer Bestellseite sanmarinobonn.com, zu Lieferando und zu Google Maps (Routenlink). Es werden keine Inhalte dieser Anbieter eingebettet; eine Verbindung entsteht erst, wenn Sie einen Link anklicken. Der Routenlink öffnet Google Maps in einem neuen Tab. Danach gelten die Datenschutzbestimmungen des jeweiligen Anbieters:'
              : 'Our website contains links to external sites, e.g. our ordering site sanmarinobonn.com, Lieferando and Google Maps (route link). No content from these providers is embedded; a connection is only made when you click a link. The route link opens Google Maps in a new tab. The privacy policies of the respective provider then apply:'}
          </p>
          <ul className="list-disc space-y-1 pl-6">
            <li><a href={site.order.ownShop} className={link} {...ext}>sanmarinobonn.com</a></li>
            <li><a href={site.order.lieferando} className={link} {...ext}>Lieferando</a></li>
            <li><a href={site.address.mapsUrl} className={link} {...ext}>Google Maps</a></li>
          </ul>
        </Section>
        <Section id="p-contact" title={de ? '7. Kontaktaufnahme' : '7. Getting in touch'}>
          <p>
            {de
              ? 'Wenn Sie uns anrufen oder eine E-Mail schreiben, verarbeiten wir Ihre Angaben (z. B. Name, Telefonnummer, Inhalt der Nachricht) nur, um Ihre Anfrage zu beantworten oder eine Reservierung zu bearbeiten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Maßnahmen) bzw. lit. f DSGVO. Wir löschen die Daten, sobald sie nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten bestehen.'
              : 'If you call or email us, we process your details (e.g. name, phone number, message content) only to answer your enquiry or handle a reservation. The legal basis is Art. 6(1)(b) GDPR (pre-contractual measures) or Art. 6(1)(f) GDPR. We delete the data once it is no longer required and no statutory retention duties apply.'}
          </p>
        </Section>
        <Section id="p-rights" title={de ? '8. Ihre Rechte' : '8. Your rights'}>
          <p>{de ? 'Sie haben das Recht auf:' : 'You have the right to:'}</p>
          <ul className="list-disc space-y-1 pl-6">
            {rights.map((r) => <li key={r}>{r}</li>)}
          </ul>
          <p>
            {de ? 'Wenden Sie sich dazu einfach an ' : 'Simply contact us at '}
            {mail}.
          </p>
        </Section>
        <Section id="p-complaint" title={de ? '9. Beschwerderecht' : '9. Right to lodge a complaint'}>
          <p>
            {de
              ? 'Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO). Für Bonn ist grundsätzlich die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Düsseldorf, zuständig.'
              : 'You may lodge a complaint with a data protection supervisory authority (Art. 77 GDPR). For Bonn, the generally competent authority is the State Commissioner for Data Protection and Freedom of Information of North Rhine-Westphalia (LDI NRW), Düsseldorf.'}
          </p>
        </Section>
      </div>
    </>
  );
}
