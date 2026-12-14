export type Ladder = { src: string; width: number; widths: number[] };

const tour = [720, 1080, 1280, 1600, 2160];

export const tourLight: Ladder = { src: '/tour/demo-light.webp', width: 2724, widths: tour };
export const tourDark: Ladder = { src: '/tour/demo-dark.webp', width: 2724, widths: tour };
export const logo: Ladder = { src: '/logo.webp', width: 496, widths: [136, 200, 272] };

export function appIcon(src: string): Ladder {
  return { src, width: 256, widths: [88, 176] };
}

export const ladders: Ladder[] = [tourLight, tourDark, logo, ...['ghostty', 'iterm2', 'rex'].map((name) => appIcon(`/terminals/${name}.webp`))];

export function variant(src: string, width: number) {
  return src.replace(/\.webp$/, `-${width}w.webp`);
}

export function srcSet({ src, width, widths }: Ladder) {
  return [...widths.map((w) => `${variant(src, w)} ${w}w`), `${src} ${width}w`].join(', ');
}
