import generated from './photos.generated.json';

export type PhotoAsset = {
  src: string;
  srcSet: { avif: string; webp: string };
  width: number;
  height: number;
};

type Entry = { width: number; height: number; widths: number[]; src: string };

function build(name: string, entry: Entry): PhotoAsset {
  const set = (ext: 'avif' | 'webp') =>
    entry.widths.map((w) => `/photos/${name}-${w}.${ext} ${w}w`).join(', ');
  return {
    src: entry.src,
    srcSet: { avif: set('avif'), webp: set('webp') },
    width: entry.width,
    height: entry.height,
  };
}

const data = generated as Record<'gastraum' | 'ende', Entry>;

export const photos = {
  gastraum: build('gastraum', data.gastraum),
  ende: build('ende', data.ende),
};
