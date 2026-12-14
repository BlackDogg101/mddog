import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { ladders, variant } from '../app/lib/images.ts';

const root = fileURLToPath(new URL('..', import.meta.url));

for (const { src, widths } of ladders) {
  for (const width of widths) {
    const out = root + 'public' + variant(src, width);
    await sharp(root + 'public' + src)
      .resize({ width, kernel: 'lanczos3' })
      .webp({ quality: 90, alphaQuality: 100, effort: 6 })
      .toFile(out);
    console.log(out);
  }
}

execFileSync(
  'uvx',
  [
    '--with', 'brotli',
    '--from', 'fonttools',
    'pyftsubset', root + 'app/fonts/AlloVariable.woff2',
    '--text=mddog',
    '--layout-features=*',
    '--flavor=woff2',
    '--output-file=' + root + 'app/fonts/AlloWordmark.woff2',
  ],
  { stdio: 'inherit' },
);
