/**
 * `pnpm build` öncesinde çalışır: `public/images` altındaki webp, jpg ve png'lerin küçük kopyalarını
 * `public/image-copies` klasörüne yazar. Böylece telefona tam boy afiş inmez.
 *
 * Katkıcıların bir şey yapması gerekmez; görseli `public/images` altına koymak yeter.
 * Kopyalar her build'de baştan üretilir, bu yüzden değişen ya da silinen görselin eskisi kalmaz.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { copiesDir, copyPath, deviceSizes, type ImageCopies, imageSizes } from "@/lib/image-copies";

const publicDir = path.join(process.cwd(), "public");
const widths = [...imageSizes, ...deviceSizes].sort((a, b) => a - b);

/** Kopyaları yazar ve en geniş kopyanın genişliğini döndürür; hiç kopya gerekmiyorsa 0. */
async function writeCopies(file: string, src: string) {
  const original = fs.readFileSync(file);
  const { pages = 1, autoOrient } = await sharp(original).metadata();
  // Hareketli görselin kopyası tek kareye düşerdi.
  if (pages > 1) return 0;

  const copies = await Promise.all(
    widths
      .filter((width) => width < autoOrient.width)
      .map(async (width) => ({
        width,
        data: await sharp(original).autoOrient().resize({ width }).webp({ quality: 80 }).toBuffer(),
      })),
  );

  let widest = 0;
  for (const { width, data } of copies) {
    // Asıl dosyadan küçük olmayan kopyanın faydası yok; bundan sonrası için asıl dosya kullanılır.
    if (data.length >= original.length) break;
    const target = path.join(publicDir, copyPath(src, width));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, data);
    widest = width;
  }
  return widest;
}

async function main() {
  fs.rmSync(path.join(publicDir, copiesDir), { recursive: true, force: true });

  const result: ImageCopies = {};
  for (const name of fs.readdirSync(path.join(publicDir, "images"), {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!/\.(webp|jpe?g|png)$/i.test(name)) continue;
    const src = `/images/${name.split(path.sep).join("/")}`.normalize("NFC");
    try {
      const widest = await writeCopies(path.join(publicDir, "images", name), src);
      if (widest) result[src] = widest;
    } catch (error) {
      // Tek bir bozuk görsel yayını durdurmasın; asıl dosya olduğu gibi kullanılır.
      console.warn(`! ${src} küçültülemedi: ${error instanceof Error ? error.message : error}`);
    }
  }

  fs.mkdirSync(path.join(publicDir, copiesDir), { recursive: true });
  fs.writeFileSync(path.join(publicDir, copiesDir, "index.json"), JSON.stringify(result));
  console.log(`✓ Küçük kopyalar (${Object.keys(result).length} görsel)`);
}

main();
