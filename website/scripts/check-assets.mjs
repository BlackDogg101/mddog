import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ladders, variant } from '../app/lib/images.ts';

const pub = fileURLToPath(new URL('../public', import.meta.url));
const missing = ladders.flatMap(({ src, widths }) => widths.map((w) => variant(src, w))).filter((p) => !existsSync(pub + p));

if (missing.length) {
  console.error(`Missing image variants, run pnpm assets:\n${missing.join('\n')}`);
  process.exit(1);
}
