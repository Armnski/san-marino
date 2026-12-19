import { Mandala } from '@/components/motion/Mandala';
import { Reveal } from '@/components/motion/Reveal';
import { getDictionary } from '@/i18n';
import type { Locale } from '@/i18n/locale';

export function Intro({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 text-center md:py-24">
      <Mandala variant="divider" className="text-on-bg-accent mx-auto mb-8 w-60" />
      <Reveal>
        <h2 className="font-display text-3xl font-semibold md:text-4xl">{t.home.introTitle}</h2>
        <p className="mt-5 text-lg leading-relaxed">{t.home.introP1}</p>
        <p className="mt-4 text-lg leading-relaxed">{t.home.introP2}</p>
      </Reveal>
    </section>
  );
}
