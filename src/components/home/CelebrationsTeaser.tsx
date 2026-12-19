import { Mandala } from '@/components/motion/Mandala';
import { Reveal } from '@/components/motion/Reveal';
import { getDictionary } from '@/i18n';
import { href } from '@/i18n/routes';
import type { Locale } from '@/i18n/locale';

export function CelebrationsTeaser({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className="mx-auto max-w-3xl px-4 py-12 text-center md:py-16">
      <Mandala variant="divider" className="text-on-bg-accent mx-auto mb-8 w-60" />
      <Reveal>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{t.home.celebTitle}</h2>
        <p className="mt-4 text-lg leading-relaxed">{t.home.celebText}</p>
        <a
          href={href('celebrations', locale)}
          className="text-on-bg-accent mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          {t.home.celebCta}
        </a>
      </Reveal>
    </section>
  );
}
