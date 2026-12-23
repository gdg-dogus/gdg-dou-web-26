/**
 * Görsellerin küçük kopyaları: `pnpm build` sırasında `scripts/resize-images.ts` üretir,
 * `src/lib/image-loader.ts` ekrana uygun olanı seçer. Genişlikler burada değişir;
 * next.config.ts de aynı listeyi kullanır.
 */

/** Ekrandan dar kutulardaki (kart, logo) görsellerin genişlikleri; hepsi en küçük `deviceSizes`'tan küçük olmalı. */
export const imageSizes = [96, 192, 288, 384, 480];
/** Ekranı kaplayabilen görsellerin genişlikleri. */
export const deviceSizes = [640, 828, 1080, 1200, 1920];

/** Kopyaların `public/` altındaki klasörü (git'e girmez). */
export const copiesDir = "/image-copies";

/** Görselin yolu (`/images/...`) → üretilen en geniş kopya. Daha küçük genişliklerin hepsi vardır. */
export type ImageCopies = Record<string, number>;

/** `/images/events/a.webp`, 640 → `/image-copies/events/a.webp-640.webp` */
export function copyPath(src: string, width: number) {
  return `${copiesDir}${src.slice("/images".length)}-${width}.webp`;
}
