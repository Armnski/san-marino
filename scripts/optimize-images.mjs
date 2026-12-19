// Reads originals from assets/photos/source, writes responsive variants to public/photos
// and src/lib/photos.generated.json. Run: npm run images
import sharp from 'sharp';
import { readdir, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'assets/photos/source');
const outDir = path.join(root, 'public/photos');
const WIDTHS = [640, 1280, 1920];

await mkdir(outDir, { recursive: true });
const manifest = {};

for (const file of (await readdir(srcDir)).sort()) {
  const name = path.parse(file).name;
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const input = path.join(srcDir, file);
  const meta = await sharp(input).metadata();
  let widths = WIDTHS.filter((w) => w <= meta.width);
  if (widths.length === 0) widths = [meta.width]; // source narrower than the smallest target
  let largest = { width: 0, height: 0 };
  for (const w of widths) {
    const img = sharp(input).resize({ width: w, withoutEnlargement: true });
    const info = await img.clone().webp({ quality: 75 }).toFile(path.join(outDir, `${name}-${w}.webp`));
    await img.clone().avif({ quality: 50 }).toFile(path.join(outDir, `${name}-${w}.avif`));
    largest = { width: info.width, height: info.height };
  }
  manifest[name] = { ...largest, widths, src: `/photos/${name}-${widths.at(-1)}.webp` };
  console.log(name, widths.join(','));
}

await sharp(path.join(srcDir, 'gastraum.jpg'))
  .resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile(path.join(outDir, 'og-image.jpg'));

await writeFile(path.join(root, 'src/lib/photos.generated.json'), JSON.stringify(manifest, null, 2) + '\n');
