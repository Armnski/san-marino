import { Mandala } from '@/components/motion/Mandala';

export function PageHeader({ title, intro }: { title: string; intro: string }) {
  return (
    <header className="mx-auto max-w-3xl px-4 pt-8 text-center">
      <h1 className="font-display text-4xl font-semibold md:text-5xl">{title}</h1>
      <Mandala variant="divider" className="text-on-bg-accent mx-auto mt-5 w-60" />
      <p className="mt-6 text-lg leading-relaxed">{intro}</p>
    </header>
  );
}
