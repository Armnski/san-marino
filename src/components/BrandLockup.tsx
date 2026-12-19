import fs from 'node:fs';
import path from 'node:path';

// Server Component: optional brand SVGs are detected at build time.
const hasFile = (name: string) => fs.existsSync(path.join(process.cwd(), 'public', 'brand', name));

type Size = 'sm' | 'lg';

const text: Record<Size, { name: string; times: string; hik: string }> = {
  sm: { name: 'text-xl', times: 'text-2xl', hik: 'text-lg' },
  lg: { name: 'text-4xl md:text-6xl', times: 'text-5xl md:text-7xl', hik: 'text-3xl md:text-5xl' },
};
const imgH: Record<Size, string> = { sm: 'h-7', lg: 'h-14 md:h-20' };

export function BrandLockup({ size = 'sm' }: { size?: Size }) {
  const sanMarinoImg = hasFile('san-marino.svg');
  const hikImg = hasFile('hidden-indian-kitchen.svg');
  const t = text[size];
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 leading-none">
      {sanMarinoImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/san-marino.svg" alt="San Marino" className={`${imgH[size]} w-auto`} />
      ) : (
        <span className={`font-display font-semibold ${t.name}`}>San Marino</span>
      )}
      <span aria-hidden="true" className={`font-display text-primary ${t.times}`}>
        ×
      </span>
      {hikImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/brand/hidden-indian-kitchen.svg" alt="Hidden Indian Kitchen" className={`${imgH[size]} w-auto`} />
      ) : (
        <span className={`font-brand text-primary ${t.hik}`}>Hidden Indian Kitchen</span>
      )}
    </span>
  );
}
